"use client";

import { useEffect, useState } from "react";
import { useApp } from "./Providers";
import { Backdrop } from "./Backdrop";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./icons";
import { site } from "@/lib/site";

const socials = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
  { label: "Facebook", href: site.facebook, Icon: FacebookIcon },
];

export function Contact() {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contact">
      <Backdrop className="contact">
        <div className="wrap contact-inner">
          <h2>{t.contact.title}</h2>
          <p className="contact-body">{t.contact.body}</p>
          <a href={`mailto:${site.email}`} className="contact-email">
            {site.email}
          </a>
          <div className="actions">
            <button type="button" onClick={copyEmail} className="btn btn-main">
              <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
            </button>
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="btn btn-line">
                <Icon />
                {label}
              </a>
            ))}
          </div>
        </div>
      </Backdrop>
    </section>
  );
}
