import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const cycleTheme = () =>
    setTheme(theme === "dark" ? "ocean" : theme === "ocean" ? "light" : "dark");

  return (
    <nav className="sticky top-0 z-50 backdrop-blur border-b border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold text-[var(--accent)]">Tamana Majedi</Link>
        <ul className="flex gap-3 text-sm items-center">
          {[
            ["Home","/"],
            ["About","/about"],
            ["Projects","/projects"],
            ["Contact","/contact"],
            ["Resume","/resume"],
          ].map(([label, to]) => (
            <li key={label}>
              <NavLink
                to={to}
                className={({isActive}) =>
                  `px-2 py-1 rounded hover:text-[var(--accent)] ${isActive ? "text-[var(--accent)] font-medium" : ""}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              onClick={cycleTheme}
              className="px-3 py-1 rounded-lg border border-[var(--border)] hover:bg-[color-mix(in_ oklab,_var(--surface)_92%,_transparent)]"
              aria-label="Toggle theme"
              title={`Theme: ${theme}`}
            >
              {theme === 'dark' ? '🌑 Dark' : theme === 'ocean' ? '🌊 Ocean' : '🌕 Light'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
