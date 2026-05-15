# ⬇️ Batch Downloader

> **Descarga lotes de videos desde Filemoon, TikTok, YouTube y +1000 sitios.**  
> Soporta archivos `.dlc`, exporta `.zip` y guarda directo en Google Drive.

---

## 🚀 Versión Cloud — Google Colab + Drive

Sin instalar nada. Abre el notebook, autoriza Drive y descarga.

[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/djklmr2025/batch-downloader/blob/master/batch_downloader_colab.ipynb)

| Paso | Qué hace |
|------|----------|
| 1️⃣ | Monta Google Drive e instala `yt-dlp` automáticamente |
| 2️⃣ | Elige la carpeta de destino en tu Drive |
| 3️⃣ | Sube y descifra tu archivo `.dlc` *(opcional)* |
| 4️⃣ | Pega los links, elige calidad y pulsa **Descargar** |
| 5️⃣ | Lista los archivos descargados con su tamaño |

✨ **Calidades disponibles:** Mejor calidad · 1080p · 720p · 480p · Solo audio MP3

---

## 🖥️ Versión Local — Node.js

Para correr la interfaz web en tu propia máquina.

### Requisitos

- [Node.js 18+](https://nodejs.org)
- [yt-dlp](https://github.com/yt-dlp/yt-dlp/releases) — en el `PATH` o en la carpeta del proyecto

### Instalación

```bash
git clone https://github.com/djklmr2025/batch-downloader
cd batch-downloader
npm install
node server.js
```

Abre **http://localhost:3000** en tu navegador.

---

## ✨ Funciones

| | |
|-|-|
| 📦 | **Descifrado `.dlc`** — arrastra el archivo y los links se cargan solos |
| ⬇️ | **Descarga en lote** — cola con barra de progreso por archivo en tiempo real |
| 🗜️ | **Exportar ZIP** — empaqueta todos los archivos de un solo clic |
| ☁️ | **Google Drive** — en la versión Colab los archivos van directo a tu Drive |
| 🎬 | **+1000 sitios** — Filemoon, YouTube, TikTok, Twitter/X, Instagram y más |

---

## 📁 Estructura

```
batch-downloader/
├── 📓 batch_downloader_colab.ipynb   ← notebook Colab (cloud)
├── 🖥️  server.js                     ← backend Express + yt-dlp
├── 🌐 index.html                     ← frontend web
├── 📦 package.json
└── 📖 README.md
```

---

## ⚡ Stack

`Node.js` · `Express` · `yt-dlp` · `Python` · `Google Colab` · `ipywidgets`

---

<p align="center">Hecho con ❤️ — powered by <a href="https://github.com/yt-dlp/yt-dlp">yt-dlp</a></p>
