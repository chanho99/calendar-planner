import React, { useState } from "react";

const Calendar: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const today = new Date();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const daysInMonth = getDaysInMonth(year, month);

    // 1일의 요일
    const firstDay = new Date(year, month, 1).getDay();

    // 달력 배열
    const CalendarDays: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) CalendarDays.push(null);
    for (let i = 1; i <= daysInMonth; i++) CalendarDays.push(i);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    return (
        <div>
            <div style={{display: "flex", justifyContent: "space-between", width: "200px", marginBottom: "10px"}}>
                <button onClick={prevMonth}>Prev</button>
                <span>{year} - {month + 1}</span>
                <button onClick={nextMonth}>Next</button>
            </div>

            <table>
                <thead>
                    <tr>
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                            <th key={d}>{d}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({length: Math.ceil(CalendarDays.length / 7)}, ((_, weekIdx) => (
                        <tr key={weekIdx}>
                            {CalendarDays.slice(weekIdx*7, weekIdx*7 + 7).map((day, idx) => (
                                <td
                                    key={idx}
                                    style={{
                                        fontWeight:
                                            day === today.getDate() &&
                                            month === today.getMonth() &&
                                            year === today.getFullYear()
                                                ? "bold"
                                                : "normal",
                                    }}
                                >
                                    {day || ""}
                                </td>
                            ))}
                        </tr>
                    )))}
                </tbody>
            </table>
        </div>
    );
};

export default Calendar;