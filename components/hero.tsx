"use client";

import type { PointerEvent } from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

// Com object-fit: contain, a altura da moldura limita a largura do retrato (2:3).
const portraitSizes = [
  "(min-width: 36rem) and (max-height: 32rem) 36vh",
  "(max-width: 47.999rem) and (max-height: 45rem) 18vh",
  "(max-width: 47.999rem) min(60vw - 2.5rem, 18rem)",
  "min(27vw, 43vh, 22rem)",
].join(", ");

const portraitSrcSet = [240, 360, 480, 640, 768, 1024]
  .map((width) => `/retrato-ilberto-${width}.webp ${width}w`)
  .join(", ");

function movePortrait(event: PointerEvent<HTMLDivElement>) {
  if (
    event.pointerType !== "mouse" ||
    !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
  ) {
    return;
  }

  const frame = event.currentTarget;
  const bounds = frame.getBoundingClientRect();
  frame.style.setProperty("--portrait-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 20}px`);
  frame.style.setProperty("--portrait-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 16}px`);
}

function resetPortrait(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--portrait-x");
  event.currentTarget.style.removeProperty("--portrait-y");
}

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="portfolio-hero">
      <div className="portfolio-shell">
        <div className="portfolio-hero-grid">
          <div className="portfolio-intro">
            <p className="portfolio-role">Desenvolvedor fullstack</p>
            <h1 id="hero-title" className="portfolio-title">
              <span className="portfolio-title-line"><span>Ilberto</span></span>{" "}
              <span className="portfolio-title-line"><span>Canuto</span></span>
            </h1>
            <p className="portfolio-description">
              Desenvolvo aplicações web e mobile com Next, TypeScript e Node.js.
            </p>
            <div className="portfolio-actions">
              <Link href="#projects" className="portfolio-action portfolio-action-primary">
                Ver projetos
              </Link>
              <Link href="#contact" className="portfolio-action">
                Entre em contato
              </Link>
            </div>
          </div>

          <div
            className="portfolio-portrait"
            onPointerMove={movePortrait}
            onPointerLeave={resetPortrait}
            onPointerCancel={resetPortrait}
          >
            <div className="portfolio-portrait-stage">
              <img
                src="/retrato-ilberto.webp"
                alt="Retrato em pixel art de Ilberto Canuto, de braços cruzados"
                width={1024}
                height={1536}
                srcSet={portraitSrcSet}
                sizes={portraitSizes}
                fetchPriority="high"
                className="portfolio-portrait-image"
              />
            </div>
          </div>
        </div>

        <div className="portfolio-hero-links">
          <Link href="#about" className="portfolio-about-link">
            <ArrowDown aria-hidden="true" size={18} />
            Sobre mim
          </Link>
          <ul className="portfolio-socials" aria-label="Links externos">
            <li>
              <a href="https://github.com/canutoilberto" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github aria-hidden="true" size={20} />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/ilberto-canuto-469422212/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin aria-hidden="true" size={20} />
              </a>
            </li>
            <li>
              <a href="mailto:canutoilberto@gmail.com" aria-label="E-mail">
                <Mail aria-hidden="true" size={20} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
