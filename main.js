const { app, BrowserWindow, session } = require('electron');
const path = require('path');

const pluginPath = path.join(__dirname, 'PepperFlashPlayer.plugin');

// Подключаем PepperFlash
app.commandLine.appendSwitch('ppapi-flash-path', pluginPath);
app.commandLine.appendSwitch('ppapi-flash-version', '32.0.0.465'); // укажите версию вашего плагина

function createWindow() {
	const win = new BrowserWindow({
		width: 1280,
		height: 800,
		webPreferences: {
			plugins: true,   // Включаем поддержку плагинов
			nodeIntegration: false,
			contextIsolation: false
		}
	});

	win.loadURL('http://2dshadowspace.ru/');

	session.defaultSession.webRequest.onBeforeSendHeaders((details, cb) => {
		details.requestHeaders['User-Agent'] =
			'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36';
		cb({ requestHeaders: details.requestHeaders });
	});
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
	if (BrowserWindow.getAllWindows().length === 0) createWindow();
});