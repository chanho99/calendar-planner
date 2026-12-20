# 🖥️ calendar-planner · desktop

calendar-planner의 데스크톱 앱 부분입니다. React로 만든 화면을 Electron으로 데스크톱 창에 띄울 예정입니다.
프로젝트 소개와 실행 방법은 [루트 README](../README.md)를 참고하세요.

## 📁 파일 구조

```
desktop/
├─ public/            정적 파일 (빌드 시 그대로 복사됨)
├─ src/
│  ├─ components/     화면 컴포넌트 (calendar.tsx 등)
│  ├─ hooks/          커스텀 훅 (use-today.ts: 오늘 날짜 갱신)
│  ├─ lib/            화면과 분리한 로직 (calendar.ts: 날짜 계산)
│  ├─ assets/         이미지 등 리소스
│  ├─ App.tsx         최상위 컴포넌트
│  └─ main.tsx        진입점
├─ index.html
└─ vite.config.ts
```
