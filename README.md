# EveryPlanner
> 일정, 할 일, D-Day, 알림, 메모를 하나로 묶은 일정 관리 앱

<br>

## 📅 Project Information
- 개발 기간 : 2026.12 - 현재
- 개발 인원 : 1명 (개인 프로젝트)
<br><br>

## 🛠️ Tech Stack
<h4>🎨 Frontend</h4>
<div>
  <img alt="React" src="https://img.shields.io/badge/React-%2361DAFB?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-%233178C6?style=flat-square&logo=TypeScript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-%23646CFF?style=flat-square&logo=Vite&logoColor=white">
</div>

<h4>🖥️ Desktop App</h4>
<img alt="Electron" src="https://img.shields.io/badge/Electron-%2347848F?style=flat-square&logo=Electron&logoColor=white">

<h4>⚙️ Backend</h4>
<div>
  <img alt="Java" src="https://img.shields.io/badge/Java-%23000000?style=flat-square">
  <img alt="Spring Boot" src="https://img.shields.io/badge/Spring%20Boot-%236DB33F?style=flat-square&logo=springboot&logoColor=white">
</div>

<h4>🗄️ Database</h4>
<div>
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-%234169E1?style=flat-square&logo=postgresql&logoColor=white">
  <img alt="Spring Data JPA" src="https://img.shields.io/badge/Spring%20Data%20JPA-%236DB33F?style=flat-square&logo=spring&logoColor=white">
</div>
<br>

## ✨ Features
### 일정·할 일
- 달력 기반 일정 관리
- 할 일 목록 관리
- 일정·할 일에 연결되는 메모
- 완료하지 않은 지난 할 일 계속 표시
- 한 줄 입력으로 일정 등록 (문장에서 날짜·시간 인식)

### 한눈에 보기
- 중요 일정 D-Day 기능
- 완료 여부 표시
- 진행률 통계 제공

### 데스크톱
- 바탕화면 고정
- 시작 시 자동 실행
- 일정 알림

### 그룹 달력
- 그룹을 만든 사람이 리더가 되어 팀원 초대·관리
- 그룹 구성원은 그룹 일정만 공유
- 개인 일정은 비공개
<br>

## ✅ Planned
- [x] 캘린더 기능 구현
- [x] 전체 레이아웃 정의
- [x] 데스크톱 애플리케이션화
- [ ] 바탕화면에 고정 기능 구현
- [ ] backend 구축
- [ ] 로그인 기능 구현
- [ ] 일정 추가 기능 구현
- [ ] 할 일 목록 기능 구현
- [ ] 완료 체크 기능 구현
- [ ] 지난 할 일 표시 기능 구현
- [ ] 메모 기능 구현
- [ ] 한 줄 입력 기능 구현
- [ ] D-Day 기능 구현
- [ ] 통계 구현
- [ ] 일정 알림 기능 구현
- [ ] 자동 실행 기능 추가
- [ ] 그룹 달력 기능 구현
- [ ] 모바일 앱 구현 (React Native, 일정·할 일 연동)
<br>

## 🚀 Getting Started
> Node.js 20.19 이상 (또는 22.12 이상) 필요

```bash
git clone https://github.com/chanho99/calendar-planner.git
cd calendar-planner/desktop
npm install
npm run dev
```
브라우저에서 http://localhost:5173 접속

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 검사 후 배포용 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 검사 |
| `npm run test` | 테스트 실행 |
<br>

## 📚 Docs
- [📝 Devlog](docs/devlog.md) : 개발 과정에서 한 생각과 고민
- [🔍 Troubleshooting](docs/troubleshooting.md) : 개발 중 겪은 문제와 해결 과정
