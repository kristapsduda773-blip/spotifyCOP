const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 600,
        backgroundColor: '#000000',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        titleBarStyle: 'hiddenInset',
        frame: process.platform === 'darwin' ? false : true,
        icon: path.join(__dirname, 'icon.png')
    });

    mainWindow.loadFile('index.html');

    // Open DevTools in development (optional)
    // mainWindow.webContents.openDevTools();

    mainWindow.on('closed', function () {
        mainWindow = null;
    });

    // Set up menu
    setupMenu();
}

function setupMenu() {
    const { Menu } = require('electron');
    
    const template = [
        {
            label: 'File',
            submenu: [
                {
                    label: 'Add Music Files',
                    accelerator: 'CmdOrCtrl+O',
                    click: () => {
                        mainWindow.webContents.send('trigger-file-select');
                    }
                },
                { type: 'separator' },
                {
                    label: 'Quit',
                    accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Playback',
            submenu: [
                {
                    label: 'Play/Pause',
                    accelerator: 'Space',
                    click: () => {
                        mainWindow.webContents.send('playback-control', 'play-pause');
                    }
                },
                {
                    label: 'Next Track',
                    accelerator: 'CmdOrCtrl+Right',
                    click: () => {
                        mainWindow.webContents.send('playback-control', 'next');
                    }
                },
                {
                    label: 'Previous Track',
                    accelerator: 'CmdOrCtrl+Left',
                    click: () => {
                        mainWindow.webContents.send('playback-control', 'prev');
                    }
                },
                { type: 'separator' },
                {
                    label: 'Shuffle',
                    accelerator: 'CmdOrCtrl+S',
                    click: () => {
                        mainWindow.webContents.send('playback-control', 'shuffle');
                    }
                },
                {
                    label: 'Repeat',
                    accelerator: 'CmdOrCtrl+R',
                    click: () => {
                        mainWindow.webContents.send('playback-control', 'repeat');
                    }
                }
            ]
        },
        {
            label: 'View',
            submenu: [
                {
                    label: 'Grid View',
                    accelerator: 'CmdOrCtrl+1',
                    click: () => {
                        mainWindow.webContents.send('view-control', 'grid');
                    }
                },
                {
                    label: 'List View',
                    accelerator: 'CmdOrCtrl+2',
                    click: () => {
                        mainWindow.webContents.send('view-control', 'list');
                    }
                },
                { type: 'separator' },
                { role: 'reload' },
                { role: 'toggleDevTools' },
                { type: 'separator' },
                { role: 'togglefullscreen' }
            ]
        },
        {
            label: 'Window',
            submenu: [
                { role: 'minimize' },
                { role: 'zoom' },
                ...(process.platform === 'darwin' ? [
                    { type: 'separator' },
                    { role: 'front' }
                ] : [
                    { role: 'close' }
                ])
            ]
        },
        {
            label: 'Help',
            submenu: [
                {
                    label: 'About',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'About Spotify Local Player',
                            message: 'Spotify Local Player',
                            detail: 'Version 1.0.0\n\nA beautiful music player for your local files.\n\nBuilt with Electron and love ♥️',
                            buttons: ['OK']
                        });
                    }
                },
                {
                    label: 'Keyboard Shortcuts',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'Keyboard Shortcuts',
                            message: 'Keyboard Shortcuts',
                            detail: 
                                'Space - Play/Pause\n' +
                                'Cmd/Ctrl + O - Add Music Files\n' +
                                'Cmd/Ctrl + → - Next Track\n' +
                                'Cmd/Ctrl + ← - Previous Track\n' +
                                'Cmd/Ctrl + S - Toggle Shuffle\n' +
                                'Cmd/Ctrl + R - Toggle Repeat\n' +
                                'Cmd/Ctrl + 1 - Grid View\n' +
                                'Cmd/Ctrl + 2 - List View\n' +
                                '↑/↓ - Volume Up/Down\n' +
                                '←/→ - Seek',
                            buttons: ['OK']
                        });
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', function () {
    if (mainWindow === null) {
        createWindow();
    }
});
