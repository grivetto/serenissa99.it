<div align="center">

# ⚡ Serena Franceri — Bungee Acrobatics & Tessuti Aerei

**Esperienza digitale futuristica per acrobatica sospesa, biomeccanica elastica e performance aerea.**

[![Sito Live](https://img.shields.io/badge/LIVE-www.serenissima99.it-06b6d4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.serenissima99.it)
[![Deploy Aruba FTP](https://img.shields.io/github/actions/workflow/status/grivetto/serenissa99.it/deploy.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Deploy%20Aruba)](https://github.com/grivetto/serenissa99.it/actions/workflows/deploy.yml)
![HTML5](https://img.shields.io/badge/HTML5-CSS3%20Glassmorphism-d946ef?style=for-the-badge&logo=html5&logoColor=white)
![Node.js](https://img.shields.io/badge/FTPS%20Sync-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

---

## ✨ Panoramica

Sito ufficiale di **Serena Franceri** ([`serenissima99.it`](https://www.serenissima99.it)), progettato con un'estetica **cyber-minimalista & neon glassmorphism** (`#030712`, accenti *cyan* `#06b6d4` e *magenta* `#d946ef`, tipografia *Rajdhani* + *Jura*) per valorizzare le discipline aeree:

- **Bungee Acrobatics (`Gravity Zero`)** — allenamento sospeso ad altissima resa metabolica e minimo impatto articolare.
- **Tessuti Aerei** — galleria video nativa `9:16` in streaming progressivo (`faststart` H.264/AAC) con anteprima istantanea.
- **Deploy continuo zero-touch** — ogni `git push` su `main` pubblica automaticamente il sito in produzione via **FTPS su Aruba**.

---

## 🗺️ Mappa del Sito

| Pagina / Sezione | File | Descrizione | Link Live |
| :--- | :--- | :--- | :--- |
| **Home & Gravity Zero** | `index.html` | Hero full-screen, benefici biomeccanici e statistiche | [serenissima99.it](https://www.serenissima99.it/index.html) |
| **Tessuti Aerei** | `index.html#tessuti-aerei` | Showcase video verticale delle performance sui tessuti | [#tessuti-aerei](https://www.serenissima99.it/index.html#tessuti-aerei) |
| **Struttura** | `struttura.html` | Ingegneria spaziale della sala, ancoraggi e fasce vettoriali | [struttura.html](https://www.serenissima99.it/struttura.html) |
| **Protocolli** | `protocolli.html` | Macro-cicli progressivi di allenamento aereo | [protocolli.html](https://www.serenissima99.it/protocolli.html) |
| **Accesso** | `prenota.html` | Terminale di richiesta accesso alle sessioni a numero chiuso | [prenota.html](https://www.serenissima99.it/prenota.html) |

---

## 📂 Struttura del Repository

```text
serenissa99.it/
├── .github/workflows/
│   └── deploy.yml          # Pipeline CI/CD GitHub Actions (deploy automatico su push)
├── index.html              # Landing page + sezione video Tessuti Aerei
├── struttura.html          # Pagina Struttura & hardware balistico
├── protocolli.html         # Pagina Protocolli di allenamento
├── prenota.html            # Pagina Accesso & prenotazioni
├── video1.mp4              # Video performance Tessuti Aerei (H.264/AAC verticale)
├── video1-poster.jpg       # Fotogramma poster per caricamento istantaneo su mobile
├── .htaccess               # Priorità index.html, MIME video/mp4 e anti-cache HTML Aruba
├── upload.js               # Script di sincronizzazione ricorsiva FTPS verso Aruba
├── connect.js              # Utility diagnostica per ispezionare la directory remota FTPS
└── .env.example            # Template variabili d'ambiente per test locali
```

---

## 🚀 Deploy Automatico (CI/CD)

Il sito utilizza **GitHub Actions** per pubblicare automaticamente ogni aggiornamento sulla webroot `/www.serenissima99.it` dell'hosting Aruba tramite connessione cifrata **FTPS**.

```mermaid
flowchart LR
    A["Modifica locale<br/>(HTML / CSS / Video)"] -->|git push origin main| B["GitHub Repository<br/>grivetto/serenissa99.it"]
    B -->|Trigger automatico| C["GitHub Actions<br/>deploy.yml"]
    C -->|FTPS TLS + Cache Purge| D["Hosting Aruba<br/>www.serenissima99.it"]
```

### Aggiornare il sito

```bash
git add .
git commit -m "feat: aggiornamento contenuti"
git push
```

Entro ~20 secondi dal `git push`, la Action pubblica le modifiche online. È anche possibile avviare un deploy manuale dalla scheda [**Actions → Deploy Sito su Aruba FTP → Run workflow**](https://github.com/grivetto/serenissa99.it/actions/workflows/deploy.yml).

### GitHub Secrets richiesti

Le credenziali non sono mai salvate nel codice sorgente ma custodite nei **Repository Secrets** di GitHub (`Settings → Secrets and variables → Actions`):

| Secret | Descrizione |
| :--- | :--- |
| `FTP_HOST` | Host FTP/FTPS Aruba (`ftp.serenissima99.it`) |
| `FTP_USER` | Utente FTP Aruba |
| `FTP_PASSWORD` | Password FTP Aruba |

---

## 🎬 Come aggiungere un nuovo video di Tessuti Aerei

1. Copia il nuovo file video (es. `video2.mp4`) nella root del progetto (e opzionalmente un'immagine di anteprima `video2-poster.jpg`).
2. In `index.html`, dentro `<div class="aerial-videos-grid">`, duplica una card `<article class="aerial-video-card">`:

```html
<article class="aerial-video-card">
    <div class="aerial-video-frame">
        <video controls playsinline preload="metadata" poster="video2-poster.jpg">
            <source src="video2.mp4" type="video/mp4">
            Il tuo browser non supporta la riproduzione video HTML5.
        </video>
    </div>
    <div class="aerial-card-meta">
        <div class="aerial-tag-row">
            <span>Video 02 • Tessuti Aerei</span>
            <span class="aerial-duration">01:10</span>
        </div>
        <h3>Titolo della Sequenza</h3>
        <p>Breve descrizione della figura o coreografia aerea.</p>
    </div>
</article>
```

3. Esegui `git add . && git commit -m "feat: aggiungi video2 tessuti aerei" && git push` — la griglia si adatterà automaticamente affiancando le card e caricando il nuovo video sul sito live.

---

<div align="center">
  <sub>Realizzato per <strong>Serena Franceri</strong> • <a href="https://www.serenissima99.it">www.serenissima99.it</a></sub>
</div>
