/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import electron from "vite-plugin-electron/simple";

// https://vite.dev/config/
export default defineConfig({
  // 빌드 후 Electron이 file://로 열 때 assets 경로가 깨지지 않도록 상대 경로 사용
  base: "./",
  plugins: [
    react(),
    // vitest 실행 시에는 Electron을 띄우지 않음
    !process.env.VITEST &&
      electron({
        main: {
          // 빌드 결과: dist-electron/main.js
          entry: "electron/main.ts",
        },
      }),
  ],
  test: {
    environment: "jsdom",
  },
});
