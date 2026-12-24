"use client";

import { useApp } from "./Providers";
import { Print } from "./Print";
import { featured, others } from "@/lib/content";

export function Projects() {
  const { t, lang } = useApp();

  return (
    <section id="projects" className="wrap section projects">
      <h2>{t.projects.title}</h2>

      {featured.map((p) => {
        const text = p.text[lang];
        return (
          <article key={p.id} id={p.id} className="project">
            <Print p={p} />
            <div className="project-text">
              <h3>{p.name}</h3>
              <p className="project-tagline">{text.tagline}</p>
              <p>{text.body}</p>
              <ul className="project-points">
                {text.points.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="project-stack">{p.stack.join(", ")}</p>
              <div className="actions">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-main">
                    {t.projects.demo}
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-line">
                    {t.projects.repo}
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}

      <h3 className="others-title">{t.projects.others}</h3>
      <ul className="rows">
        {others.map((o) => (
          <li key={o.id} className="row">
            <h4>{o.name[lang]}</h4>
            <div>
              <p>{o.body[lang]}</p>
              <p className="row-note">{o.stack}</p>
            </div>
            <p className="row-side">
              <span>{o.period}</span>
              {o.repo && (
                <a href={o.repo} target="_blank" rel="noreferrer" aria-label={`${t.projects.repo}: ${o.name[lang]}`}>
                  {t.projects.repo}
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
