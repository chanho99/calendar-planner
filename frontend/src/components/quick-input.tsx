import React, { useState } from "react";
import './quick-input.css';

/** 한 줄 입력창. 문장 인식(규칙 방식)은 "한 줄 입력 기능 구현"에서 붙일 예정 */
const QuickInput: React.FC = () => {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: 인식 결과 미리보기 → 저장
    };

    return (
        <form className="quick-input" onSubmit={handleSubmit}>
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="예: 내일 오후 3시 회의"
                aria-label="한 줄 입력"
            />
            <button type="submit" className="icon-button" aria-label="등록">⏎</button>
        </form>
    );
};

export default QuickInput;
