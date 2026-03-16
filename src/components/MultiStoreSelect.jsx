import React, { useState, useRef, useEffect } from "react";
import "../css/MultiStoreSelect.css";

export default function MultiStoreSelect({ options, value = [], onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggle = (opt) => {
    let next;
    if (opt === "ALL") {
      next = value.length === options.length ? [] : options.map(o => o.value);
    } else {
      next = value.includes(opt)
        ? value.filter(v => v !== opt)
        : [...value, opt];
    }
    onChange(next);
  };

  const label =
    value.length === 0
      ? "Select Store"
      : value.length === options.length
      ? "All Stores Selected"
      : `${value.length} Store(s) Selected`;

  return (
    <div className="multi-select" ref={ref}>
      <button className="multi-select-btn" onClick={() => setOpen(!open)}>
        {label}
        <span>▾</span>
      </button>

      {open && (
        <div className="multi-select-menu">
          <div className="option" onClick={() => toggle("ALL")}>
            <input
              type="checkbox"
              checked={value.length === options.length}
              readOnly
            />
            <span>All Stores</span>
          </div>

          {options.map((opt) => (
            <div
              key={opt.value}
              className="option"
              onClick={() => toggle(opt.value)}
            >
              <input
                type="checkbox"
                checked={value.includes(opt.value)}
                readOnly
              />
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
