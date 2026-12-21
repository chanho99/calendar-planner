import { app, BrowserWindow } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ESM에서는 __dirname이 없어서 직접 만든다.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 개발 중(npm run dev)에는 vite-plugin-electron이 Vite 개발 서버 주소를 넣어준다.
const devServerUrl = process.env.VITE_DEV_SERVER_URL;

let win: BrowserWindow | null = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1000,
    height: 500,
    minWidth: 1000,
    minHeight: 500,
  });

  if (devServerUrl) {
    win.loadURL(devServerUrl);
  } else {
    // 빌드 후: dist-electron/main.js 기준으로 ../dist/index.html
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  win.on("closed", () => {
    win = null;
  });
}

app.whenReady().then(createWindow);

// Windows/Linux: 창을 모두 닫으면 앱 종료 (트레이 단계에서 바뀔 예정)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// macOS: Dock 아이콘 클릭 시 창이 없으면 다시 생성
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
