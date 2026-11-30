const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  transcribeAudio: (data) => ipcRenderer.invoke('transcribe-audio', data),
  onToggleRecording: (callback) => ipcRenderer.on('toggle-recording', () => callback()),
  onCancelRecording: (callback) => ipcRenderer.on('cancel-recording', () => callback()),
  resizeWindow: (size) => ipcRenderer.send('resize-window', size),
  cancelAction: () => ipcRenderer.send('cancel-recording-action')
});
