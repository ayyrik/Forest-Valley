const { app, BrowserWindow, ipcMain } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
let win, status = { text: 'Checking for updates…', ready: false };
const report = (text, ready = false) => {
  status = { text, ready };
  if (win && !win.isDestroyed()) win.webContents.send('status', status);
};
function open() {
  win = new BrowserWindow({ width: 1280, height: 720, backgroundColor: '#05080a', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  win.removeMenu();
  win.loadFile('launcher.html');
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
}
ipcMain.handle('info', () => ({ version: app.getVersion(), status }));
ipcMain.on('play', (e, full) => { win.setFullScreen(!!full); win.loadFile(path.join('game', 'index.html')); });
ipcMain.on('quit', () => app.quit());
ipcMain.on('install', () => autoUpdater.quitAndInstall());
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  open();
  if (!app.isPackaged) return report('Development copy: updates are off');
  autoUpdater.on('update-available', i => report(`Downloading update ${i.version}…`));
  autoUpdater.on('download-progress', p => report(`Downloading update… ${Math.round(p.percent)}%`));
  autoUpdater.on('update-downloaded', i => report(`Update ${i.version} is ready`, true));
  autoUpdater.on('update-not-available', () => report('Game is up to date'));
  autoUpdater.on('error', () => report('Could not check for updates. You can still play.'));
  autoUpdater.checkForUpdates().catch(() => {});
});
app.on('window-all-closed', () => app.quit());
