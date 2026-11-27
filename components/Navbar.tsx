"use client";

import { useState } from "react";
import Logo from "@/components/Logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why TerTech" },
  { href: "#projects", label: "Work" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="tt-nav">
      <div className="tt-nav-inner">
        <Logo />

        <nav className="tt-nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="tt-btn tt-btn-primary">
          Start a Project
        </a>

        <button
          className="tt-menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="tt-mobile-panel">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="tt-btn tt-btn-primary" onClick={() => setOpen(false)}>
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
}
