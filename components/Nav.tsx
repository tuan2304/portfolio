"use client";

import { useApp } from "./Providers";
import { site } from "@/lib/site";

const links = ["projects", "process", "journey", "contact"] as const;

export function Nav() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();

  return (
    <header className="nav">
      <nav aria-label="Primary" className="wrap nav-row">
        <a href="#top" className="nav-name">
          {site.handle}
        </a>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`}>{t.nav[l]}</a>
            </li>
          ))}
        </ul>

        <div className="nav-tools">
          <div role="group" aria-label={t.toggles.lang} className="lang">
            {(["vi", "en"] as const).map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}>
                {l === "vi" ? "Việt" : "Eng"}
              </button>
            ))}
          </div>
          <button type="button" onClick={toggleTheme} className="light-switch">
            <span aria-hidden className="light-switch-bulb" />
            {theme === "dark" ? t.toggles.toLight : t.toggles.toDark}
          </button>
        </div>
      </nav>
    </header>
  );
}
