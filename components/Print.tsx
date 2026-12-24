"use client";

import Image from "next/image";
import { useState } from "react";
import { useApp } from "./Providers";
import type { Featured } from "@/lib/content";

/** A photo print you can turn over: screenshots on the front, how it works written on the back. */
export function Print({ p }: { p: Featured }) {
  const { t, lang } = useApp();
  const [flipped, setFlipped] = useState(false);
  const text = p.text[lang];

  return (
    <div className="print-holder">
      <div className="print" data-flipped={flipped || undefined}>
        <div className="print-face print-front" inert={flipped}>
          <div className={`print-grid layout-${p.layout}`}>
            {p.shots.map((s, i) => (
              <span key={s.src} className="frame">
                <Image
                  src={s.src}
                  alt={s.alt[lang]}
                  width={1280}
                  height={800}
                  sizes={
                    p.layout === "one-three" && i === 0
                      ? "(max-width: 900px) 92vw, 640px"
                      : "(max-width: 900px) 46vw, 320px"
                  }
                />
              </span>
            ))}
          </div>
          <p className="print-foot">
            <span className="strip-name">{p.name}</span>
            <span>{p.period}</span>
          </p>
        </div>

        <div className="print-face print-back" inert={!flipped}>
          <p className="print-back-title">{text.backTitle}</p>
          {p.backCode && (
            <pre tabIndex={0}>
              <code>{p.backCode}</code>
            </pre>
          )}
          {text.backSteps && (
            <ol>
              {text.backSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <button type="button" className="flip" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
        {flipped ? t.projects.flipBack : text.flip}
      </button>
    </div>
  );
}
