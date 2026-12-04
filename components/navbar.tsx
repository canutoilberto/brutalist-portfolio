"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

const navLinks = [
  { href: "/#home", label: "Início" },
  { href: "/#about", label: "Sobre" },
  { href: "/#skills", label: "Habilidades" },
  { href: "/#projects", label: "Projetos" },
  { href: "/#contact", label: "Contato" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
      <div className="portfolio-shell portfolio-header-inner">
        <Link href="/" className="portfolio-brand" onClick={() => setIsMenuOpen(false)}>
          <span>DEV</span> NENO
        </Link>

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
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="portfolio-theme">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
