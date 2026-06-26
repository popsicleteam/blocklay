import { BrowserWindow } from 'electrobun/bun';

const mainWindow = new BrowserWindow({
  title: 'Blocklay',
  url: 'views://mainview/index.html',
  frame: {
    width: 1200,
    height: 800,
  },
});

const webview = mainWindow.webview;

if (Bun.env.NODE_ENV !== 'production') webview.openDevTools();
