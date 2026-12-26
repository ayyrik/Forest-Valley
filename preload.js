const { contextBridge, ipcRenderer } = require('electron');
if (location.pathname.endsWith('launcher.html')) contextBridge.exposeInMainWorld('launcher', {
  info: () => ipcRenderer.invoke('info'),
  play: full => ipcRenderer.send('play', full),
  quit: () => ipcRenderer.send('quit'),
  install: () => ipcRenderer.send('install'),
  onStatus: fn => ipcRenderer.on('status', (e, s) => fn(s))
});
