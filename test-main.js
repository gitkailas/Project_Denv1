const { app, BrowserWindow } = require('electron');

console.log('Testing minimal electron app');
console.log('app:', app);
console.log('BrowserWindow:', BrowserWindow);

function createWindow() {
  const win = new BrowserWindow({ width: 800, height: 600 });
  win.loadURL('data:text/html,<h1>Test</h1>');
}

app.whenReady().then(() => {
  console.log('App is ready!');
  createWindow();
});
