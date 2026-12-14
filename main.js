// Sailor Stock Transfer - Windows desktop app (Electron)
// Apps developed by Rangpur Team
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

if (!app.requestSingleInstanceLock()) { app.quit(); }

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 900,
    minHeight: 600,
    title: 'Sailor Stock Transfer',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#eef1f6',
    show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });

  // Excel / PDF: ask where to save, starting in the Downloads folder
  win.webContents.session.on('will-download', (_e, item) => {
    item.setSaveDialogOptions({
      title: 'Save file',
      defaultPath: path.join(app.getPath('downloads'), item.getFilename())
    });
  });

  // Links to websites open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

const menu = Menu.buildFromTemplate([
  { label: 'File', submenu: [
    { label: 'Print', accelerator: 'Ctrl+P', click: () => win && win.webContents.executeJavaScript("document.getElementById('pr').click()") },
    { type: 'separator' },
    { role: 'quit', label: 'Exit' }
  ]},
  { label: 'View', submenu: [
    { role: 'reload', label: 'Reset (clear uploads)' },
    { type: 'separator' },
    { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' },
    { type: 'separator' },
    { role: 'togglefullscreen' }
  ]},
  { label: 'Help', submenu: [
    { label: 'About', click: () => require('electron').dialog.showMessageBox(win, {
        type: 'info', title: 'About',
        message: 'Sailor Stock Transfer ' + app.getVersion(),
        detail: 'Apps developed by Rangpur Team'
    }) }
  ]}
]);

app.whenReady().then(() => {
  Menu.setApplicationMenu(menu);
  createWindow();
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
