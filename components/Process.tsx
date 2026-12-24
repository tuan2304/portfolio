"use client";

import { useApp } from "./Providers";

export function Process() {
  const { t } = useApp();

  return (
    <section id="process" className="process">
      <div className="wrap section">
        <div className="process-head">
          <h2>{t.process.title}</h2>
          <p>{t.process.body}</p>
        </div>
        <ol className="countdown">
          {t.process.steps.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden className={`count count-${i}`}>
                {i < 3 ? 3 - i : <span className="count-shutter" />}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
