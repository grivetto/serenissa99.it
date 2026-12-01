const ftp = require("basic-ftp");
const fs = require("fs");
const path = require("path");

const IGNORED_ENTRIES = new Set([
    ".git",
    ".github",
    ".gitignore",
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

        // Se è presente la pagina di cortesia predefinita di Aruba (index.php ~34KB),
        // la rinominiamo in backup così Apache serve index.html come homepage.
        const remoteFiles = await client.list();
        const defaultPhp = remoteFiles.find(f => f.isFile && f.name === "index.php" && f.size === 34517);
        if (defaultPhp) {
            console.log("Rilevata pagina di cortesia Aruba (index.php): rinomino in index.php.aruba-bak");
            await client.rename("index.php", "index.php.aruba-bak");
        }

        await uploadDirectoryFiltered(client, __dirname, true);
        console.log("Deploy completato con successo!");
    } catch (err) {
        console.error("Errore durante il deploy FTP:", err);
        process.exitCode = 1;
    } finally {
        client.close();
    }
}

deploySite();
