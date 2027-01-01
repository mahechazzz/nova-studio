const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
const fs = require('fs');
const https = require('https');

// Configurar autoUpdater para GitHub Releases
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, '../public/favicon.svg'),
    title: 'Nova — terminal de agente',
  });

  // Cargar la app construida (Vite) o en dev el servidor local
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  // Conectar eventos de autoUpdater con IPC para notificar al renderer
  autoUpdater.on('checking-for-update', () => {
    mainWindow?.webContents.send('nova:checking-for-update');
  });

  autoUpdater.on('update-available', (info) => {
    mainWindow?.webContents.send('nova:update-available', {
      version: info.version,
      files: info.files,
      releaseNotes: info.releaseNotes,
      releaseDate: info.releaseDate,
    });
  });

  autoUpdater.on('update-not-available', () => {
    mainWindow?.webContents.send('nova:update-not-available');
  });

  autoUpdater.on('download-progress', (progress) => {
    mainWindow?.webContents.send('nova:download-progress', {
      percent: progress.percent,
      transferred: progress.transferred,
      total: progress.total,
    });
  });

  autoUpdater.on('update-downloaded', (info) => {
    mainWindow?.webContents.send('nova:update-downloaded', {
      version: info.version,
      releaseNotes: info.releaseNotes,
      releaseName: info.releaseName,
      releaseDate: info.releaseDate,
      urls: info.urls,
      path: info.filePath,
      isSilent: info.isSilent,
      isRequired: info.isRequired,
      isMandatory: info.isMandatory,
      isDeltaUpdate: info.isDeltaUpdate,
      sha2: info.sha2,
    });
  });

  autoUpdater.on('error', (err) => {
    mainWindow?.webContents.send('nova:update-error', err?.message ?? 'Error desconocido');
  });

  // Verificar actualizaciones al iniciar
  setTimeout(() => {
    autoUpdater.checkForUpdates();
  }, 5000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC: obtener información de la versión actual
ipcMain.handle('app:get-version', () => {
  return app.getVersion();
});

// IPC: abrir enlace externo (ej. enlace de descarga en navegador)
ipcMain.handle('app:open-external', async (event, url) => {
  await shell.openExternal(url);
});

// IPC: descargar archivo (fallback manual si autoUpdater no puede)
ipcMain.handle('app:download-file', async (event, { url, fileName }) => {
  const downloads = app.getPath('downloads');
  const filePath = path.join(downloads, fileName);

  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filePath);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve({ path: filePath, size: response.headers['content-length'] });
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {});
      reject(err);
    });
  });
});

// IPC: solicitar descarga de actualización vía autoUpdater
ipcMain.handle('app:download-update', async () => {
  try {
    await autoUpdater.downloadUpdate();
    return { success: true };
  } catch (err) {
    return { success: false, error: err?.message ?? 'Error descargando actualización' };
  }
});

// IPC: instalar actualización descargada (reinicia la app)
ipcMain.handle('app:install-update', () => {
  autoUpdater.quitAndInstall();
});

module.exports = { createWindow };
