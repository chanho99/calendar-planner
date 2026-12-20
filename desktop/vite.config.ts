/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // 훅·컴포넌트 테스트에 필요한 브라우저 환경(document, window)을 흉내 냄
    environment: "jsdom",
  },
});
