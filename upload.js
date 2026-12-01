const crypto = require("crypto");
const ftp = require("basic-ftp");
const fs = require("fs");
const https = require("https");
const path = require("path");
const { Readable } = require("stream");

const IGNORED_ENTRIES = new Set([
    ".git",
    ".github",
    ".gitignore",
    ".gitattributes",
    ".env",
    ".env.local",
    ".env.example",
    "node_modules",
    "package.json",
    "package-lock.json",
    "connect.js",
    "upload.js",
    "README.md",
    "https-github.com-grivetto-serenissa99.it"
]);

async function uploadDirectoryFiltered(client, localDir, isRoot = false) {
    const entries = fs.readdirSync(localDir, { withFileTypes: true });

    for (const entry of entries) {
        if (entry.name.startsWith(".git")) continue;
        if (isRoot && IGNORED_ENTRIES.has(entry.name)) continue;

        const fullLocalPath = path.join(localDir, entry.name);
        if (entry.isDirectory()) {
            await client.ensureDir(entry.name);
            await uploadDirectoryFiltered(client, fullLocalPath, false);
            await client.cdup();
        } else if (entry.isFile()) {
            console.log(`Uploading ${fullLocalPath} -> ${entry.name}`);
            await client.uploadFrom(fullLocalPath, entry.name);
        }
    }
}

async function purgeArubaCache(client) {
    const token = crypto.randomBytes(12).toString("hex");
    const tempFile = `_purge_${token}.php`;
    const phpCode = `<?php
header("Cache-Control: no-cache, no-store, must-revalidate");
foreach (["www.serenissima99.it", "serenissima99.it"] as $h) {
    $ctx = stream_context_create([
        "http" => [
            "method" => "GET",
            "header" => "Host: " . $h . "\\r\\nConnection: close\\r\\n",
            "timeout" => 5,
            "ignore_errors" => true
        ]
    ]);
    @file_get_contents("http://127.0.0.1:8889/purge/", false, $ctx);
}
echo "OK";
`;
    try {
        await client.uploadFrom(Readable.from([phpCode]), tempFile);
        await new Promise((resolve) => {
            const req = https.get(`https://www.serenissima99.it/${tempFile}`, { timeout: 8000 }, (res) => {
                res.resume();
                res.on("end", resolve);
            });
            req.on("error", () => resolve());
            req.on("timeout", () => {
                req.destroy();
                resolve();
            });
        });
        console.log("Cache Aruba HiSpeedCache aggiornata.");
    } catch (err) {
        console.warn("Avviso svuotamento cache Aruba:", err.message);
    } finally {
        try {
            await client.remove(tempFile);
        } catch (_) {}
    }
}

async function deploySite() {
    const host = process.env.FTP_HOST || "ftp.serenissima99.it";
    const user = process.env.FTP_USER;
    const password = process.env.FTP_PASSWORD;
    const remoteDir = process.env.FTP_REMOTE_DIR || "/www.serenissima99.it";

    if (!user || !password) {
        console.error("Errore: imposta le variabili d'ambiente FTP_USER e FTP_PASSWORD.");
        process.exit(1);
    }

    const client = new ftp.Client(30000);
    client.ftp.verbose = false;

    try {
        try {
            await client.access({
                host,
                user,
                password,
                secure: true,
                secureOptions: { rejectUnauthorized: false }
            });
            console.log(`Connesso via FTPS a ${host}`);
        } catch (tlsErr) {
            console.warn(`FTPS non disponibile (${tlsErr.message}), riprovo in FTP standard...`);
            await client.access({
                host,
                user,
                password,
                secure: false
            });
            console.log(`Connesso via FTP a ${host}`);
        }

        await client.cd(remoteDir);
        console.log(`Cartella remota attiva: ${remoteDir}`);

        const remoteFiles = await client.list();
        const defaultPhp = remoteFiles.find(f => f.isFile && f.name === "index.php" && f.size === 34517);
        if (defaultPhp) {
            console.log("Rilevata pagina di cortesia Aruba (index.php): rinomino in index.php.aruba-bak");
            await client.rename("index.php", "index.php.aruba-bak");
        }

        await uploadDirectoryFiltered(client, __dirname, true);
        await purgeArubaCache(client);
        console.log("Deploy completato con successo!");
    } catch (err) {
        console.error("Errore durante il deploy FTP:", err);
        process.exitCode = 1;
    } finally {
        client.close();
    }
}

deploySite();
