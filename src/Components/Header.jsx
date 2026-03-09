import { useState, useRef, useEffect } from "react";
import { MdDarkMode, MdOutlineDarkMode } from "react-icons/md";

function Header({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="w-full bg-white dark:bg-[#1e2535] shadow-sm border-b border-gray-100 dark:border-white/10 px-6 h-16 flex items-center justify-between transition-colors duration-300">

     
      <a href="#" className="text-lg font-bold tracking-tight text-gray-900 transition-opacity dark:text-white hover:opacity-80">
        🌍 Where in the World?
      </a>

    
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium
            border transition-all duration-200
            bg-gray-50 dark:bg-white/5
            border-gray-200 dark:border-white/10
            text-gray-700 dark:text-gray-200
            hover:border-indigo-400 dark:hover:border-indigo-500
            hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500/30
            ${open ? "border-indigo-500 ring-2 ring-indigo-500/20" : ""}
          `}
        >
          {darkMode
            ? <MdDarkMode size={18} className="text-indigo-400" />
            : <MdOutlineDarkMode size={18} className="text-gray-500" />
          }
          <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
          <svg
            className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

     
        <div className={`
          absolute right-0 mt-2 w-44 z-50
          bg-white dark:bg-[#1e2535]
          border border-gray-100 dark:border-white/10
          rounded-xl shadow-xl overflow-hidden
          transition-all duration-200 origin-top
          ${open ? "opacity-100 scale-y-100" : "opacity-0 scale-y-95 pointer-events-none"}
        `}>
          {[
            { value: false, label: "Light Mode", icon: <MdOutlineDarkMode size={16} /> },
            { value: true,  label: "Dark Mode",  icon: <MdDarkMode size={16} /> },
          ].map((opt, i) => (
            <button
              key={opt.label}
              onClick={() => { setDarkMode(opt.value); setOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 text-sm
                transition-colors duration-150
                ${darkMode === opt.value
                  ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5"
                }
                ${i === 0 ? "border-b border-gray-50 dark:border-white/5" : ""}
              `}
            >
              <span className={darkMode === opt.value ? "text-indigo-500" : "text-gray-400"}>
                {opt.icon}
              </span>
              {opt.label}
              {darkMode === opt.value && (
                <svg className="w-3.5 h-3.5 ml-auto" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;