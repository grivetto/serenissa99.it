# Serena Franceri | Bungee Acrobatics (`serenissima99.it`)

Sito web ufficiale pubblicato su **https://www.serenissima99.it**.

## Deploy automatico (GitHub Actions)

Ad ogni `git push` sul branch `main` del repository [`grivetto/serenissa99`](https://github.com/grivetto/serenissa99) (e [`grivetto/serenissa99.it`](https://github.com/grivetto/serenissa99.it)), il workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) pubblica automaticamente via FTPS tutti i file del sito nella cartella `/www.serenissima99.it` su Aruba e svuota la cache Aruba HiSpeedCache.

### GitHub Secrets configurati
- `FTP_HOST`: host FTP Aruba (`ftp.serenissima99.it`)
- `FTP_USER`: utente FTP Aruba
- `FTP_PASSWORD`: password FTP Aruba
