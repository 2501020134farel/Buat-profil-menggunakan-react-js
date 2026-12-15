import { useState } from "react";
import type { NavItem } from "../types";
import type { Theme } from "../hooks";

interface NavbarProps {
  logoText: string;
  logoAccent: string;
  items: NavItem[];
  activeId: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ logoText, logoAccent, items, activeId, theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-content">
        <a className="logo" href="#home">
          {logoText}
          <span>{logoAccent}</span>
        </a>
        <div className="nav-right">
          <nav className={open ? "open" : ""} aria-label="Navigasi utama">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeId === item.href.slice(1) ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Ganti tema">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Buka menu">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
