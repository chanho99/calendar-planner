import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useToday } from "./use-today";

// 날짜만 비교하기 위한 도우미 ([년, 월(0~11), 일])
const ymd = (d: Date) => [d.getFullYear(), d.getMonth(), d.getDate()];

describe("useToday", () => {
    beforeEach(() => {
        // 가짜 시계: 실제 날짜를 바꾸지 않고 테스트 안에서만 시간을 조작
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 6, 23, 59, 59)); // 2026-12-06 23:59:59
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("처음에는 현재 날짜를 돌려준다", () => {
        const { result } = renderHook(() => useToday());
        expect(ymd(result.current)).toEqual([2026, 11, 6]);
    });

    it("자정이 지나면 다음 날로 바뀐다", () => {
        const { result } = renderHook(() => useToday());

        act(() => vi.advanceTimersByTime(1000)); // 1초 → 12-07 00:00:00

        expect(ymd(result.current)).toEqual([2026, 11, 7]);
    });

    it("자정이 연속으로 지나도 매일 바뀐다 (다음 자정 타이머를 다시 예약)", () => {
        const { result } = renderHook(() => useToday());

        act(() => vi.advanceTimersByTime(1000)); // 12-07 00:00:00
        act(() => vi.advanceTimersByTime(24 * 60 * 60 * 1000)); // 12-08 00:00:00

        expect(ymd(result.current)).toEqual([2026, 11, 8]);
    });

    it("월과 연도가 바뀌는 자정도 처리한다", () => {
        vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 59)); // 2026-12-31 23:59:59
        const { result } = renderHook(() => useToday());

        act(() => vi.advanceTimersByTime(1000));

        expect(ymd(result.current)).toEqual([2027, 0, 1]);
    });

    it("같은 날에는 값이 바뀌지 않는다 (불필요한 다시 그리기 없음)", () => {
        vi.setSystemTime(new Date(2026, 11, 6, 9, 0, 0));
        const { result } = renderHook(() => useToday());
        const first = result.current;

        // 같은 날 오후에 창이 포커스를 받아도 같은 객체를 유지
        vi.setSystemTime(new Date(2026, 11, 6, 15, 0, 0));
        act(() => {
            window.dispatchEvent(new Event("focus"));
        });

        expect(result.current).toBe(first);
    });

    it("절전으로 타이머가 늦어져도 포커스를 받으면 날짜를 맞춘다", () => {
        const { result } = renderHook(() => useToday());

        // 타이머는 실행하지 않고 시계만 이틀 뒤로 (절전 중 시간이 흐른 상황)
        vi.setSystemTime(new Date(2026, 11, 8, 8, 0, 0));
        expect(ymd(result.current)).toEqual([2026, 11, 6]);

        act(() => {
            window.dispatchEvent(new Event("focus"));
        });

        expect(ymd(result.current)).toEqual([2026, 11, 8]);
    });

    it("창이 다시 보일 때도 날짜를 맞춘다", () => {
        const { result } = renderHook(() => useToday());

        vi.setSystemTime(new Date(2026, 11, 8, 8, 0, 0));
        act(() => {
            document.dispatchEvent(new Event("visibilitychange"));
        });

        expect(ymd(result.current)).toEqual([2026, 11, 8]);
    });

    it("화면에서 사라지면 타이머를 정리한다", () => {
        const { unmount } = renderHook(() => useToday());
        expect(vi.getTimerCount()).toBe(1);

        unmount();

        expect(vi.getTimerCount()).toBe(0);
    });
});
