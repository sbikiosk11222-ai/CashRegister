const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

// >>> YAHAN APNA APPS SCRIPT WEB APP URL DAALEIN (https://script.google.com/macros/s/.../exec) <<<
const APP_URL = 'https://script.google.com/macros/s/AKfycbyIU_BM0j4lRD-QbWoaxSxkbrQYIwQPMXTr3xLUYPJN5C7OsWCC7gew0yEvLVUoVznm5A/exec';

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 850,
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });

  // Google login ke liye normal Chrome jaisa browser dikhe
  const ua = win.webContents.getUserAgent().replace(/\s?Electron\/[\d.]+/, '').replace(/\s?cashregister\/[\d.]+/i, '');
  win.webContents.setUserAgent(ua);

  Menu.setApplicationMenu(null);
  win.maximize();

  if (!APP_URL || APP_URL.indexOf('PASTE_') === 0) {
    win.loadFile(path.join(__dirname, 'offline.html'));
  } else {
    win.loadURL(APP_URL);
  }

  // Internet na ho ya page na khule to offline page
  win.webContents.on('did-fail-load', (e, code, desc, url, isMainFrame) => {
    if (isMainFrame && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
  });

  // Bahar ke links default browser me
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\/(script\.google\.com|accounts\.google\.com|[a-z0-9-]+\.googleusercontent\.com)/.test(url)) {
      return { action: 'allow' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
