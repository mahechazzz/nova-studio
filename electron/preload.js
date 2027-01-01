const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('novaElectron', {
  getVersion: () => ipcRenderer.invoke('app:get-version'),
  openExternal: (url) => ipcRenderer.invoke('app:open-external', url),
  downloadFile: (url, fileName) => ipcRenderer.invoke('app:download-file', { url, fileName }),
  onUpdateAvailable: (callback) => {
    ipcRenderer.on('nova:update-available', (_event, info) => callback(info));
  },
  onUpdateDownloaded: (callback) => {
    ipcRenderer.on('nova:update-downloaded', (_event, info) => callback(info));
  },
  installUpdate: () => ipcRenderer.invoke('app:install-update'),
});
