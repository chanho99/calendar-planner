import React, { useState } from "react";
import { WEEKDAY_LABELS, addMonths, buildMonthWeeks, isSameDay } from "../lib/calendar";
import { useToday } from "../hooks/use-today";
import './calendar.css';

type CalendarProps = {
    /** 헤더 오른쪽 끝에 놓을 버튼 (위치 잠금 등) */
    headerActions?: React.ReactNode;
};

const Calendar: React.FC<CalendarProps> = ({ headerActions }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const today = useToday();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const weeks = buildMonthWeeks(year, month);

    const prevMonth = () => setCurrentDate(addMonths(currentDate, -1));
    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    return (
        <section className="calendar">
            {/* 헤더 = 창 손잡이. 버튼은 드래그 영역에서 제외됨 */}
            <header className="calendar-header drag-region">
                <h1 className="calendar-title">{year}년 {month + 1}월</h1>
                <div className="calendar-nav">
                    <button className="icon-button" onClick={prevMonth} aria-label="이전 달">‹</button>
                    <button className="icon-button" onClick={nextMonth} aria-label="다음 달">›</button>
                </div>
                <div className="calendar-actions">{headerActions}</div>
            </header>

            <table className="calendar-table">
                <thead>
                    <tr>
                        {WEEKDAY_LABELS.map(d => (
                            <th key={d}>{d}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {weeks.map((week, weekIdx) => (
                        <tr key={weekIdx}>
                            {week.map((day, idx) => (
                                <td key={idx}>
                                    {day && (
                                        <span className={isSameDay(new Date(year, month, day), today) ? "today" : undefined}>
                                            {day}
                                        </span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default Calendar;
