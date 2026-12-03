"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CalEvent = { day: number; span: number; title: string };

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Sample events, shown only for the initial featured month (matching what's announced today).
const FEATURED_YEAR = 2026;
const FEATURED_MONTH = 11; // December
const FEATURED_EVENTS: CalEvent[] = [
  { day: 1, span: 1, title: "Epiroc GM Meet" },
  { day: 2, span: 1, title: "The Next Order: Talent, Tech & Growth" },
  { day: 9, span: 1, title: "SafeandGreen" },
  { day: 11, span: 3, title: "Cinematica Expo 2026" },
];

type View = "Month" | "Week" | "Day";

export function EventsCalendar() {
  const [year, setYear] = useState(FEATURED_YEAR);
  const [month, setMonth] = useState(FEATURED_MONTH);
  const [view, setView] = useState<View>("Month");

  const events = year === FEATURED_YEAR && month === FEATURED_MONTH ? FEATURED_EVENTS : [];

  const cells = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    return Array.from({ length: totalCells }, (_, i) => {
      const dayNum = i - firstDay + 1;
      if (dayNum < 1) {
        return { day: daysInPrevMonth + dayNum, current: false };
      }
      if (dayNum > daysInMonth) {
        return { day: dayNum - daysInMonth, current: false };
      }
      return { day: dayNum, current: true };
    });
  }, [year, month]);

  const goToToday = () => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  };

  const goPrev = () => {
    setMonth((m) => {
      if (m === 0) {
        setYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  };

  const goNext = () => {
    setMonth((m) => {
      if (m === 11) {
        setYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  };

  const eventForDay = (day: number) => events.find((e) => day >= e.day && day < e.day + e.span);

  return (
    <div className="border border-foreground/10 bg-background">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 border-b border-foreground/10">
        <div className="flex items-center gap-1">
          {(["Month", "Week", "Day"] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              disabled={v !== "Month"}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                view === v
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground disabled:hover:text-muted-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <span className="font-mono text-sm tracking-wide order-first sm:order-none">
          {MONTH_NAMES[month]}, {year}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={goPrev}
            aria-label="Previous month"
            className="w-8 h-8 flex items-center justify-center border border-foreground/15 rounded-full hover:border-foreground/40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goNext}
            aria-label="Next month"
            className="w-8 h-8 flex items-center justify-center border border-foreground/15 rounded-full hover:border-foreground/40 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={goToToday}
            className="px-4 h-8 text-sm font-medium border border-foreground/15 rounded-full hover:border-foreground/40 transition-colors"
          >
            Today
          </button>
        </div>
      </div>

      {/* Weekday header */}
      <div className="grid grid-cols-7 border-b border-foreground/10">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="py-3 text-center font-mono text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground"
          >
            <span className="hidden sm:inline">{wd}</span>
            <span className="sm:hidden">{wd.slice(0, 3)}</span>
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7">
        {cells.map((cell, i) => {
          const ev = cell.current ? eventForDay(cell.day) : undefined;
          return (
            <div
              key={i}
              className={`min-h-[72px] sm:min-h-[96px] p-2 border-b border-r border-foreground/10 [&:nth-child(7n)]:border-r-0 ${
                cell.current ? "" : "bg-foreground/[0.02]"
              }`}
            >
              <span
                className={`font-mono text-xs ${cell.current ? "text-foreground" : "text-foreground/25"}`}
              >
                {String(cell.day).padStart(2, "0")}
              </span>
              {ev && (
                <div className="mt-1.5 bg-emerald-700/90 text-white text-[10px] leading-snug px-1.5 py-1 rounded-sm truncate">
                  {ev.title}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
