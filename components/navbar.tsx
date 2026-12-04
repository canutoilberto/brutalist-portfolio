"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { portfolioChapters } from "@/lib/portfolio-navigation";
import { ModeToggle } from "./mode-toggle";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isHome = usePathname() === "/";

  useEffect(() => {
    if (!isHome) return;

    const header = headerRef.current;
    const sections = portfolioChapters.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function updatePosition() {
      frame = 0;
      if (!header) return;

      const reader = document.documentElement;
      const maximum = reader.scrollHeight - reader.clientHeight;
      const progress = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
      header.style.setProperty("--portfolio-progress", String(progress));

      const readingLine = header.offsetHeight + reader.clientHeight * 0.22;
      const current = sections.findLastIndex((section) =>
        section && section.getBoundingClientRect().top <= readingLine
      );
      setActiveChapter(Math.max(0, current));
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updatePosition();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
      header?.style.removeProperty("--portfolio-progress");
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMenuOpen) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="portfolio-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      {isHome && <a href="#conteudo" className="portfolio-skip">Ir para o conteúdo</a>}
      <div className="portfolio-shell portfolio-header-inner">
        <Link href="/" className="portfolio-brand" onClick={() => setIsMenuOpen(false)}>
          <span>DEV</span> NENO
        </Link>

        {isHome && (
          <span className="portfolio-chapter-position">
            <span className="sr-only">Capítulo atual: {portfolioChapters[activeChapter].label}</span>
            <span aria-hidden="true">
              {String(activeChapter + 1).padStart(2, "0")} / {String(portfolioChapters.length).padStart(2, "0")}
            </span>
          </span>
        )}

        <button
          ref={toggleRef}
          type="button"
          className="portfolio-menu-toggle"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="portfolio-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>

        <nav
          id="portfolio-navigation"
          aria-label="Navegação principal"
          className="portfolio-menu"
          data-open={isMenuOpen}
        >
          <ul>
            {portfolioChapters.map(({ id, label }, index) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  aria-current={isHome && activeChapter === index ? "location" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span aria-hidden="true" className="portfolio-nav-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="portfolio-theme">
          <ModeToggle />
        </div>
      </div>
      {isHome && <div aria-hidden="true" className="portfolio-progress" />}
    </header>
  );
}
