// Preload script for Electron
// This file runs in the renderer process before the web page loads

const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
    onTriggerFileSelect: (callback) => {
        ipcRenderer.on('trigger-file-select', callback);
    },
    onPlaybackControl: (callback) => {
        ipcRenderer.on('playback-control', (event, action) => callback(action));
    },
    onViewControl: (callback) => {
        ipcRenderer.on('view-control', (event, view) => callback(view));
    }
});
