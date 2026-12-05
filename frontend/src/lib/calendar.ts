// 달력 날짜 계산 로직 (화면 컴포넌트와 분리)
// month는 JavaScript Date와 같이 0(1월)~11(12월)을 사용한다.

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** 해당 월의 일 수 */
export const getDaysInMonth = (year: number, month: number): number =>
    new Date(year, month + 1, 0).getDate();

/** 해당 월 1일의 요일 (0: 일요일 ~ 6: 토요일) */
export const getFirstWeekday = (year: number, month: number): number =>
    new Date(year, month, 1).getDay();

/**
 * 해당 월의 달력을 주 단위로 나눈 배열.
 * 1일 이전의 빈칸은 null로 채운다.
 * 달력 마지막 주 빈칸 채우기 추가
 */
export const buildMonthWeeks = (year: number, month: number): (number | null)[][] => {
    const days: (number | null)[] = [];
    for (let i = 0; i < getFirstWeekday(year, month); i++) days.push(null);
    for (let i = 1; i <= getDaysInMonth(year, month); i++) days.push(i);
    while (days.length % 7 != 0) days.push(null); // 달력 마지막 주 빈칸 채우기

    const weeks: (number | null)[][] = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
    return weeks;
};

/** 기준 날짜에서 n개월 이동한 달의 1일 */
export const addMonths = (date: Date, n: number): Date =>
    new Date(date.getFullYear(), date.getMonth() + n, 1);

/** 두 날짜가 같은 날인지 (시간은 무시) */
export const isSameDay = (a: Date, b: Date): boolean =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
