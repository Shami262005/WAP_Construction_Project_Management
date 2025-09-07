const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const isDev = !app.isPackaged;

let mainWindow

function createSplash() {
  splashWindow = new BrowserWindow({
    width: 400,
    height: 300,
    frame:     false,            
    transparent: false,
    alwaysOnTop: true,
    center: true,
    resizable:  false,
    show:      false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    }
  });
  splashWindow.loadFile(path.join(__dirname, 'splash.html'));
  splashWindow.once('ready-to-show', () => splashWindow.show());
}

function createMain() {
  mainWindow = new BrowserWindow({
    width:         1000,
    height:        700,
    fullscreen: false,
    fullscreenable: true, 
    frame: true, 
    show:          false,        // wait until ready
    autoHideMenuBar: false,       // ← hides the File/Edit menu
    backgroundColor: '#FDFEFF',  // ← match your splash background
    title:           'WAP Project Manager', // ← your custom title
    webPreferences: {
      preload:  path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (isDev) {
    mainWindow.maximize();
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    mainWindow.webContents.openDevTools(); 


  }

  // once React is ready, swap splash → main
  mainWindow.once('ready-to-show', () => {
    setTimeout(() => {
      mainWindow.show();
    },); // wait 1s so splash is visible
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null); // extra safeguard
  // createSplash();
  createMain();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
