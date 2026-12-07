"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navigation, type SectionId } from "@/content/portfolio";

export function Navigation() {
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileMenu = useRef<HTMLElement>(null);

  useEffect(() => {
    let scheduled = false;
    const update = () => {
      const threshold = window.innerHeight * 0.34;
      let current: SectionId = "home";
      for (const item of navigation) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= threshold) current = item.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
      scheduled = false;
    };
    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileMenu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = () => { setOpen(false); menuButton.current?.focus(); };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "Tab") {
        const links = mobileMenu.current?.querySelectorAll<HTMLAnchorElement>("a");
        const last = links?.[links.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          menuButton.current?.focus();
        } else if (event.shiftKey && document.activeElement === menuButton.current) {
          event.preventDefault();
          last?.focus();
        }
      }
    };
    const onResize = () => { if (window.innerWidth >= 1100) setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  function navigateTo(id: SectionId) {
    setActive(id);
    setOpen(false);
    // Restore a meaningful focus destination after the mobile menu closes.
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="Resya Zahrani Yulian — Home" onClick={() => navigateTo("home")}>
          <span className="brand-monogram">R<span>Y</span><i>.</i></span>
          <span className="brand-caption">RESYA Z. YULIAN<span>FINANCE & ACCOUNTING</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => setActive(item.id)}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} type="button" aria-label="Toggle light and dark mode" title="Toggle light and dark mode">
            <Moon className="theme-moon" size={18} aria-hidden="true" />
            <Sun className="theme-sun" size={18} aria-hidden="true" />
          </button>
          <a className="header-contact" href="#contact" onClick={() => navigateTo("contact")}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
          <button ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <nav ref={mobileMenu} id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-label="Mobile navigation" hidden={!open}>
        <div className="container mobile-nav-inner">
          <p className="mobile-nav-label">EXPLORE THE PORTFOLIO</p>
          {navigation.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} onClick={() => navigateTo(item.id)}>
              <span className="mobile-nav-number">0{index + 1}</span>{item.label}<ArrowUpRight size={21} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
