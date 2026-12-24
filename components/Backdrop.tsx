import type { ReactNode } from "react";

/** A roll of seamless studio paper pulled down behind the content. Used at the start and end of the page. */
export function Backdrop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`backdrop ${className}`}>
      <div aria-hidden className="backdrop-roll" />
      <div className="backdrop-paper">{children}</div>
    </div>
  );
}
