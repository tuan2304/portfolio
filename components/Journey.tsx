"use client";

import { useApp } from "./Providers";

export function Journey() {
  const { t } = useApp();

  return (
    <section id="journey" className="wrap section">
      <h2>{t.journey.title}</h2>
      <ol className="rows">
        {t.journey.items.map((item) => (
          <li key={item.org} className="row">
            <h3>{item.org}</h3>
            <div>
              <p className="row-role">{item.role}</p>
              <p>{item.body}</p>
            </div>
            <p className="row-side">
              <span>{item.time}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
