"use client";

import { useApp } from "./Providers";
import { Backdrop } from "./Backdrop";
import { Booth } from "./Booth";
import { site } from "@/lib/site";

export function Hero() {
  const { t } = useApp();

  return (
    <Backdrop className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>
            <span>Vũ Huỳnh</span> <span>Anh Tuấn</span>
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="actions">
            <a href={site.cv} download className="btn btn-main">
              {t.hero.cv}
            </a>
            <a href="#projects" className="btn btn-line">
              {t.hero.work}
            </a>
          </div>
        </div>
        <Booth />
      </div>
    </Backdrop>
  );
}
