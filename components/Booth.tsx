"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import { featured } from "@/lib/content";

const BEAT = 520;

/** The photobooth: press the shutter, it counts 3-2-1, flashes, and prints the next project's strip. */
export function Booth() {
  const { t } = useApp();
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [count, setCount] = useState(0);
  const [printing, setPrinting] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  function print() {
    setCount(0);
    setPrevious(current);
    setCurrent((current + 1) % featured.length);
    setRun((r) => r + 1);
  }

  function shoot() {
    if (count > 0 || printing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      print();
      return;
    }
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    timers.current.length = 0;
    setCount(3);
    at(BEAT, () => setCount(2));
    at(BEAT * 2, () => setCount(1));
    at(BEAT * 3, () => {
      setPrinting(true);
      print();
    });
    at(BEAT * 3 + 1500, () => setPrinting(false));
  }

  const busy = count > 0 || printing;
  const project = featured[current];

  const strip = (index: number, state: "in" | "out") => {
    const p = featured[index];
    return (
      <a
        key={`${state}-${run}`}
        href={`#${p.id}`}
        className={`strip ${run > 0 ? `strip-${state}` : ""}`}
        aria-hidden={state === "out" || undefined}
        tabIndex={state === "out" ? -1 : undefined}
        aria-label={`${t.booth.see} ${p.name}`}
      >
        {p.shots.map((s) => (
          <span key={s.src} className="frame">
            <Image src={s.src} alt="" width={1280} height={800} sizes="220px" loading="eager" />
          </span>
        ))}
        <span className="strip-foot">
          <span className="strip-name">{p.name}</span>
          <span>{p.period}</span>
        </span>
      </a>
    );
  };

  return (
    <div className="booth">
      {run > 0 && <div key={run} aria-hidden className="flash" />}

      <div className="booth-panel">
        <div aria-hidden className="lens" data-on={count > 0 || undefined}>
          <span className="lens-glass">{count > 0 ? count : ""}</span>
        </div>

        <div aria-hidden className="bulbs">
          {[3, 2, 1].map((n) => (
            <span key={n} data-lit={(count > 0 && count <= n) || undefined} />
          ))}
        </div>

        <button type="button" className="shutter" onClick={shoot} aria-disabled={busy} aria-describedby="booth-hint">
          <span>{t.booth.shoot}</span>
        </button>
        <p id="booth-hint" className="booth-hint">
          {printing ? t.booth.printing : t.booth.hint}
        </p>
        <p className="sr-only" aria-live="polite">
          {run > 0 && !printing ? `${t.booth.printed}: ${project.name}` : ""}
        </p>
      </div>

      <div className="booth-print">
        <div aria-hidden className="slot" />
        <div className="strip-window">
          {previous !== null && run > 0 && strip(previous, "out")}
          {strip(current, "in")}
        </div>
      </div>
    </div>
  );
}
