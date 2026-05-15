# 🚀 Batch Downloader

Descarga lotes de videos desde Filemoon, TikTok, YouTube y 1000+ sitios más.
Soporta archivos `.dlc` y genera `.zip` con todo al final.

---

## ✅ Requisitos previos

### 1. Node.js
Descarga e instala desde: https://nodejs.org (versión 18 o superior)

### 2. yt-dlp
Descarga el ejecutable desde: https://github.com/yt-dlp/yt-dlp/releases

**Windows:**  
Descarga `yt-dlp.exe` y ponlo en la misma carpeta del proyecto  
O agrégalo al PATH del sistema para usarlo desde cualquier lugar

**macOS / Linux:**
```bash
# macOS
brew install yt-dlp

# Linux
sudo curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp
sudo chmod a+rx /usr/local/bin/yt-dlp
```

---

## ▶️ Instalación y arranque

```bash
# 1. Entra a la carpeta del proyecto
cd batch-downloader

# 2. Instala las dependencias Node
npm install

# 3. Arranca el servidor
node server.js
```

Abre el navegador en: **http://localhost:3000**

---

## 🎯 Cómo usarlo

### Opción A — Links directos
1. Pega los enlaces en el textarea (uno por línea)
2. Pulsa **⬇ Descargar Todo**
3. Observa el progreso en tiempo real
4. Cuando termine, pulsa **📦 Descargar ZIP con todo**

### Opción B — Archivo .dlc
1. Arrastra el archivo `.dlc` a la zona de drop (o haz clic para seleccionarlo)
2. Los enlaces se descifran automáticamente y se cargan en el textarea
3. Sigue desde el paso 2 de la Opción A

---

## 📁 Estructura
```
batch-downloader/
├── server.js       ← backend (Express + yt-dlp + ZIP)
├── index.html      ← frontend (interfaz web)
├── package.json    ← dependencias Node
├── downloads/      ← aquí se guardan los archivos (se crea solo)
└── uploads/        ← temporal para .dlc (se crea solo)
```

---

## ⚠️ Notas
- Los archivos se guardan en la carpeta `downloads/`
- Si yt-dlp no está en el PATH, pon `yt-dlp.exe` en la misma carpeta del proyecto
- El descifrado de `.dlc` requiere conexión a Internet (usa dcrypt.it)
- El ZIP se genera en el momento, no se guarda en disco
