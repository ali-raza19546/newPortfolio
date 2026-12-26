"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Credentials", href: "#credentials" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const heroImage = "./me1.jpeg";
const heroImageAlt = "Muhammad Usman portfolio visual";

export function PortfolioHero({ children }: { children?: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const pointerTarget = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });
  const pointerCurrent = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;

    const tick = () => {
      pointerCurrent.current.x +=
        (pointerTarget.current.x - pointerCurrent.current.x) * 0.12;
      pointerCurrent.current.y +=
        (pointerTarget.current.y - pointerCurrent.current.y) * 0.12;
      cursor.style.transform = `translate3d(${pointerCurrent.current.x}px, ${pointerCurrent.current.y}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerTarget.current.x = event.clientX;
      pointerTarget.current.y = event.clientY;
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, .project, .tech-tile")) {
        cursor.classList.add("is-hovering");
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, .project, .tech-tile")) {
        cursor.classList.remove("is-hovering");
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const handleHeroMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setTilt({
      y: (0.5 - x) * 8, // if you want to card press on hovering x: (0.5 - y) * 8, && y: (x - 0.5) * 7
      x: (y - 0.5) * 7, // if you want to card up on hovering y: (0.5 - x) * 8, &&  x: (y - 0.5) * 7,
    });
  };

  const handleHeroLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <main className="portfolio-shell">
      <div className="ambient-glow" aria-hidden="true" />
      <span className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      <header className="site-header ">
        <a
          className="wordmark flex items-center"
          href="#top"
          aria-label="Portfolio home"
        >
          <img src="./logo.jpeg" alt="Logo" className="w-10 h-10" />
          <span className="wordmark-dot">Muhammad Usman</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">
          Let&apos;s talk{" "}
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-pulse" /> MERN Stack Developer
          </p>
          <h1 id="hero-title">
            Muhammad Usman
            <br />
            <em>MERN Stack</em>
            <br />
            Developer.
          </h1>
          <p className="hero-intro">
            I’m a MERN Stack Developer focused on building clean, responsive,
            and reliable web applications with modern technologies.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href="#contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="Muhammad Usman portfolio visual"
          role="img"
          onPointerMove={handleHeroMove}
          onPointerLeave={handleHeroLeave}
        >
          <div
            className="portrait-frame"
            style={{
              transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translate3d(0, 0, 0) scale(1.01)`,
            }}
          >
            {heroImage ? (
              <img className="hero-image" src={heroImage} alt={heroImageAlt} />
            ) : (
              <>
                <div className="portrait-grid" aria-hidden="true" />
                <div className="portrait-orb" aria-hidden="true" />
                <div className="portrait-silhouette" aria-hidden="true">
                  <div className="portrait-head" />
                  <div className="portrait-body" />
                </div>
              </>
            )}
            <span className="portrait-label">PROFILE / 01</span>
            <span className="portrait-coordinates">PAKISTAN / D.I. KHAN</span>
          </div>
          <div className="visual-caption">
            <span>Developer profile</span>
            <span>MERN / web applications</span>
          </div>
        </div>
      </section>
      {children}
    </main>
  );
}
