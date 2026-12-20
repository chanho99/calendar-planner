import { useState } from "react";
import Calendar from "./components/calendar";
import QuickInput from "./components/quick-input";
import SidePanel from "./components/side-panel";
import "./App.css";

function App() {
  // 바탕화면 고정 앱이라 기본은 잠금 상태 (창이 실수로 움직이지 않게)
  const [locked, setLocked] = useState(true);

  const lockButton = (
    <button
      className="icon-button"
      onClick={() => setLocked((prev) => !prev)}
      aria-pressed={locked}
      aria-label={locked ? "위치 잠금 해제" : "위치 잠금"}
      title={locked ? "위치 잠금 해제" : "위치 잠금"}
    >
      {locked ? "🔒" : "🔓"}
    </button>
  );

  return (
    <div className={`app${locked ? " locked" : ""}`}>
      <main className="app-main">
        <Calendar headerActions={lockButton} />
        <QuickInput />
      </main>
      <SidePanel />
    </div>
  );
}

export default App;
