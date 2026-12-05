import { useEffect, useState } from "react";
import { isSameDay } from "../lib/calendar";

/** 오늘 날짜. 자정이 지나거나 절전에서 깨어나면 갱신됨 */
export const useToday = (): Date => {
    const [today, setToday] = useState(() => new Date());

    useEffect(() => {
        // 날짜가 바뀌었을 때만 갱신 (같은 날이면 다시 그리지 않음)
        const refresh = () =>
            setToday(prev => (isSameDay(prev, new Date()) ? prev : new Date()));

        // 다음 자정까지 기다렸다가 갱신
        const now = new Date();
        const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const timer = setTimeout(refresh, nextMidnight.getTime() - now.getTime());

        // 창이 다시 보일 때(절전 해제, 다른 창에서 돌아옴) 확인
        document.addEventListener("visibilitychange", refresh);
        window.addEventListener("focus", refresh);

        return () => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", refresh);
            window.removeEventListener("focus", refresh);
        };
    }, [today]); // today가 바뀌면 다음 자정 타이머를 새로 예약

    return today;
};
