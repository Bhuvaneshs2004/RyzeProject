import { useEffect, useRef, useState, useCallback } from "react";
import "../Styles/Hero.css";

const NAV_LINKS = ["Products", "Developers", "Pricing", "Company"];

// ... FEATURES array stays the same ...

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const heroRef = useRef(null);
  const lastScrollY = useRef(0);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);
      if (currentScrollY <= 50) setShowNavbar(true);
      else if (currentScrollY > lastScrollY.current) setShowNavbar(false);
      else setShowNavbar(true);
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeMenu(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  // Close when resizing to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    const onChange = (e) => { if (e.matches) closeMenu(); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [closeMenu]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <div className="lp-root">
      <div className="lp-bg" />

      {/* Navbar */}
      <nav className={`lp-nav ${scrolled ? "scrolled" : ""} ${showNavbar ? "show-nav" : "hide-nav"}`}>
        <a href="#" className="lp-nav-logo">
          <div className="lp-nav-logo-mark">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M8 3v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          Nexus
        </a>

        <ul className="lp-nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}><a href="#">{link}</a></li>
          ))}
        </ul>

        <div className="lp-nav-actions">
          <a href="#" className="btn btn-ghost">Sign in</a>
          <a href="#" className="btn btn-primary">Get started</a>
        </div>

        {/* Hamburger — mobile only */}
        <button className="hamburger-btn" onClick={openMenu} aria-label="Open menu">
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>
      </nav>

      {/* Fullscreen Mobile Menu */}
      <div
        className={`fullscreen-menu ${menuOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) closeMenu(); }}
      >
        <button className="fm-close-btn" onClick={closeMenu} aria-label="Close menu">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className="fm-inner">
          <ul className="fm-links">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href="#" onClick={closeMenu}>
                  {link} <span className="fm-arrow">↗</span>
                </a>
              </li>
            ))}
          </ul>

        </div>
      </div>

      {/* Hero */}
      <section className="lp-hero" ref={heroRef}>
        <div className="lp-hero-badge">
          <span className="lp-hero-badge-dot" />
          Now live in 180 countries
        </div>

        <h1>
          Payments infrastructure
          <br />
          built for <span className="lp-hero-accent">the future</span>
        </h1>

        <p className="lp-hero-sub">
          The complete payments platform for modern businesses.
          Process, issue, and optimize — all through a single,
          developer-first API.
        </p>

        <div className="lp-hero-actions">
          <a href="#" className="btn btn-primary btn-lg">
            Start building free
          </a>

          <a href="#" className="btn btn-secondary btn-lg">
            Read the docs
          </a>
        </div>
      </section>
    </div>
  );
}