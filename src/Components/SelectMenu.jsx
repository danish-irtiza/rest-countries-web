import React, { useId, useState, useRef, useEffect } from "react";

const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania", "Antarctic"];

function SelectMenu({ selected, setSelected }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const displayed = selected || "Filter by Region";

  return (
    <div ref={ref} className="relative w-56 font-sans select-none">
   
      <button
        onClick={() => setOpen((o) => !o)}
        className={`
          w-full flex items-center justify-between gap-3
          px-4 py-3 rounded-xl text-sm font-medium
          border transition-all duration-200
          bg-white dark:bg-[#1e2535]
          border-gray-200 dark:border-white/10
          text-gray-700 dark:text-gray-200
          shadow-sm hover:shadow-md
          hover:border-indigo-400 dark:hover:border-indigo-500
          focus:outline-none focus:ring-2 focus:ring-indigo-500/40
          ${open ? "border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/20" : ""}
        `}
      >
        <span className={selected ? "text-gray-800 dark:text-white" : "text-gray-400 dark:text-gray-500"}>
          {displayed}
        </span>

       
        <span className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <svg className="w-4 h-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

   
      <div className={`
        absolute z-50 mt-2 w-full
        bg-white dark:bg-[#1e2535]
        border border-gray-100 dark:border-white/10
        rounded-xl shadow-xl overflow-hidden
        transition-all duration-200 origin-top
        ${open ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-1 pointer-events-none"}
      `}>

        {selected && (
          <button
            onClick={() => { setSelected(""); setOpen(false); }}
            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-indigo-500 dark:text-indigo-400
              hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border-b border-gray-100 dark:border-white/10
              transition-colors duration-150 flex items-center gap-2"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear filter
          </button>
        )}

        {regions.map((reg, i) => (
          <button
            key={reg}
            onClick={() => { setSelected(reg); setOpen(false); }}
            className={`
              w-full text-left px-4 py-2.5 text-sm
              flex items-center justify-between
              transition-colors duration-150
              ${selected === reg
                ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-medium"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5"
              }
              ${i !== regions.length - 1 ? "border-b border-gray-50 dark:border-white/5" : ""}
            `}
          >
            <span>{reg}</span>
            {selected === reg && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SelectMenu;