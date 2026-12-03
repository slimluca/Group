"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("menu-open");
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Dog Haven Group home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <Image src="/brand/dog-haven-group-logo-128.png" alt="" width={54} height={54} priority />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Dog Haven Group</span>
            <span>Global dog ownership platform</span>
          </span>
        </Link>
        <nav className="desktop-nav template-nav" aria-label="Primary navigation">
          {navItems.filter((item) => item.label !== "Journal").map((item) => (
            <Link
              className={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "active" : ""}
              aria-current={pathname === item.href ? "page" : undefined}
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Link className="header-cta" href="/global-travel/dog-passport-planner">
            Plan a journey <span aria-hidden="true">→</span>
          </Link>
        </nav>
        <button ref={menuButton} className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          <span aria-hidden="true">{open ? "X" : "Menu"}</span>
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-panel ${open ? "open" : ""}`} aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
        ))}
        <Link href="/about" onClick={() => setOpen(false)}>About</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}
