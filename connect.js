const ftp = require("basic-ftp");

async function connectAndList() {
    const host = process.env.FTP_HOST || "ftp.serenissima99.it";
    const user = process.env.FTP_USER;
    const password = process.env.FTP_PASSWORD;
    const remoteDir = process.env.FTP_REMOTE_DIR || "/www.serenissima99.it";

    if (!user || !password) {
        console.error("Missing FTP_USER or FTP_PASSWORD environment variables.");
        process.exit(1);
    }

    const client = new ftp.Client();
    client.ftp.verbose = true;
    try {
        await client.access({
            host,
            user,
            password,
            secure: true,
            secureOptions: { rejectUnauthorized: false }
        });
        console.log("Connected to FTPS successfully.");
        await client.cd(remoteDir);
        const list = await client.list();
        console.log(`Directory contents of ${remoteDir}:`);
        list.forEach(item => {
            console.log(`- ${item.name} (${item.isDirectory ? "Directory" : "File"}, ${item.size} bytes)`);
        });
    } catch (err) {
        console.error("FTP Connection Error:", err.message);
        process.exitCode = 1;
    } finally {
        client.close();
    }
}

connectAndList();
