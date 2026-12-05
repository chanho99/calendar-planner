import React, { useState } from "react";
import './side-panel.css';

type PanelView = "main" | "memo";

/** 오른쪽 패널. 평소에는 D-Day와 오늘 할 일, 메모 버튼을 누르면 잠시 메모로 바뀜 */
const SidePanel: React.FC = () => {
    const [view, setView] = useState<PanelView>("main");

    if (view === "memo") {
        return (
            <aside className="side-panel">
                <header className="side-panel-header">
                    <button className="icon-button" onClick={() => setView("main")} aria-label="돌아가기">‹</button>
                    <h2>메모</h2>
                </header>
                <div className="side-panel-body">
                    <p className="empty">메모가 없습니다</p>
                </div>
            </aside>
        );
    }

    return (
        <aside className="side-panel">
            {/* 패널 안에서만 스크롤 */}
            <div className="side-panel-body">
                <section className="panel-section">
                    <h2>D-Day</h2>
                    <p className="empty">등록된 D-Day가 없습니다</p>
                </section>
                <section className="panel-section">
                    <h2>오늘 할 일</h2>
                    <p className="empty">오늘 할 일이 없습니다</p>
                </section>
            </div>
            <footer className="side-panel-footer">
                <button className="panel-button" onClick={() => setView("memo")}>📝 메모</button>
            </footer>
        </aside>
    );
};

export default SidePanel;
