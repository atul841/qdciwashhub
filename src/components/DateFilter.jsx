import React, { useState, useRef, useEffect } from "react";
import "../css/DateFilter.css";

export default function DateFilter({ onApply }) {
  const [open, setOpen] = useState(false);

  // 👉 default today set
  const today = new Date();
  const todayISO = today.toISOString().slice(0, 10);

  const [from, setFrom] = useState(todayISO);
  const [to, setTo] = useState(todayISO);

  const format = (d) =>
    new Date(d).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  // 👉 button label default today
  const [label, setLabel] = useState(`📅 ${format(todayISO)} - ${format(todayISO)}`);

  const ref = useRef();

  // outside click close
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const quickSelect = (type) => {
    const today = new Date();
    let start = new Date();
    let end = new Date();

    switch (type) {
      case "today":
        break;

      case "yesterday":
        start.setDate(today.getDate() - 1);
        end.setDate(today.getDate() - 1);
        break;

      case "currentWeek": {
        const day = today.getDay();
        const diff = today.getDate() - day + (day === 0 ? -6 : 1);
        start = new Date(today.setDate(diff));
        end = new Date();
        break;
      }

      case "previousWeek": {
        const day = today.getDay();
        const diff = today.getDate() - day - 6;
        start = new Date(today.setDate(diff));
        end = new Date(start);
        end.setDate(start.getDate() + 6);
        break;
      }

      case "currentMonth":
        start = new Date(today.getFullYear(), today.getMonth(), 1);
        end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        break;

      case "previousMonth":
        start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        end = new Date(today.getFullYear(), today.getMonth(), 0);
        break;

      case "currentYear":
        start = new Date(today.getFullYear(), 0, 1);
        end = new Date(today.getFullYear(), 11, 31);
        break;

      case "previousYear":
        start = new Date(today.getFullYear() - 1, 0, 1);
        end = new Date(today.getFullYear() - 1, 11, 31);
        break;

      default:
        return;
    }

    const startISO = start.toISOString().slice(0, 10);
    const endISO = end.toISOString().slice(0, 10);

    setFrom(startISO);
    setTo(endISO);

    // 👉 quick select par label bhi update
    setLabel(`📅 ${format(startISO)} - ${format(endISO)}`);
  };

  return (
    <div className="date-filter-wrapper" ref={ref}>
      <button className="calendar-btn" onClick={() => setOpen(!open)}>
        {label}
      </button>

      {open && (
        <div className="date-filter-popup">
          <div className="quick-list">
            <button onClick={() => quickSelect("today")}>Today</button>
            <button onClick={() => quickSelect("yesterday")}>Yesterday</button>
            <button onClick={() => quickSelect("currentWeek")}>Current Week</button>
            <button onClick={() => quickSelect("previousWeek")}>Previous Week</button>
            <button className="active" onClick={() => quickSelect("currentMonth")}>
              Current Month
            </button>
            <button onClick={() => quickSelect("previousMonth")}>Previous Month</button>
            <button onClick={() => quickSelect("currentYear")}>Current Year</button>
            <button onClick={() => quickSelect("previousYear")}>Previous Year</button>
          </div>

          <div className="range-box">
            <label>From</label>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            <label>To</label>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />

            <div className="actions">
              <button
                className="submit"
                onClick={() => {
                  setLabel(`📅 ${format(from)} - ${format(to)}`);
                  onApply({ from, to });
                  setOpen(false);
                }}
              >
                Submit
              </button>

              <button
                className="clear"
                onClick={() => {
                  setFrom(todayISO);
                  setTo(todayISO);
                  setLabel(`📅 ${format(todayISO)} - ${format(todayISO)}`);
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
