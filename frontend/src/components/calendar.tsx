import React, { useState } from "react";
import { WEEKDAY_LABELS, addMonths, buildMonthWeeks, isSameDay } from "../lib/calendar";
import './calendar.css';

const Calendar: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const today = new Date();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const weeks = buildMonthWeeks(year, month);

    const prevMonth = () => setCurrentDate(addMonths(currentDate, -1));
    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <button onClick={prevMonth}>Prev</button>
                <span>{year} - {month + 1}</span>
                <button onClick={nextMonth}>Next</button>
            </div>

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
                                    {day && <span
                                        style={{
                                            fontWeight: isSameDay(new Date(year, month, day), today)
                                                ? "bold"
                                                : "normal",
                                        }}
                                    >
                                        {day}
                                    </span>}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Calendar;
