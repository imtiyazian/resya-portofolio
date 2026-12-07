"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolio } from "@/content/portfolio";

function subscribeToYear(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

export function Footer({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(subscribeToYear, () => new Date().getFullYear(), () => buildYear);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main"><div className="footer-identity"><a href="#home">{portfolio.name}<span>.</span></a><p>{portfolio.title}</p></div><p className="footer-purpose">Designed with purpose.<br />Built for professionalism.</p><a className="back-to-top" href="#home">Back to top<span><ArrowUp size={18} aria-hidden="true" /></span></a></div>
        <div className="footer-bottom"><p>© {year} {portfolio.name}. All rights reserved.</p><a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">LinkedIn<ArrowUpRight size={14} aria-hidden="true" /></a><span>PRECISION. PURPOSE. PERSPECTIVE.</span></div>
      </div>
    </footer>
  );
}
