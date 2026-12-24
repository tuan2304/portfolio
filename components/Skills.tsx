"use client";

import { useApp } from "./Providers";
import { skillGroups } from "@/lib/content";

export function Skills() {
  const { t } = useApp();

  return (
    <section id="skills" className="wrap section skills">
      <h2>{t.skills.title}</h2>
      <dl>
        {skillGroups.map((g) => (
          <div key={g.id}>
            <dt>{t.skills.groups[g.id]}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
        <div>
          <dt>{t.skills.langs}</dt>
          <dd>{t.skills.langItems}</dd>
        </div>
      </dl>
    </section>
  );
}
