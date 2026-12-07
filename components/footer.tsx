import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { portfolioChapters } from "@/lib/portfolio-navigation";
import { CookiePreferencesButton } from "./cookie-preferences";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-shell">
        <div className="portfolio-footer-main">
          <div>
            <Link href="/" className="portfolio-brand">
              <span>DEV</span> NENO
            </Link>
            <ul className="portfolio-socials" aria-label="Redes sociais e e-mail">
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
                <a href="https://x.com/canutoilberto" target="_blank" rel="noopener noreferrer" aria-label="X">
                  <Twitter aria-hidden="true" size={20} />
                </a>
              </li>
              <li>
                <a href="mailto:canutoilberto@gmail.com" aria-label="E-mail">
                  <Mail aria-hidden="true" size={20} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="portfolio-mono">Serviços</h2>
            <ul>
              <li>Desenvolvimento web e mobile</li>
              <li>Consultoria técnica</li>
              <li>Arquitetura de software</li>
            </ul>
          </div>
          <nav aria-label="Capítulos do portfólio">
            <h2 className="portfolio-mono">Capítulos</h2>
            <ul>
              {portfolioChapters.map(({ id, label }) => (
                <li key={id}><a href={`/#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <a href="/#home" className="portfolio-back-top">
            <span aria-hidden="true" className="portfolio-back-top-portrait">
              <Image src="/retrato-voltar-ao-inicio.webp" alt="" width={280} height={420} />
            </span>
            <span className="portfolio-text-link portfolio-back-top-label">
              <ArrowUp aria-hidden="true" size={18} /> Voltar ao início
            </span>
          </a>
        </div>
        <div className="portfolio-footer-end">
          <p>© {currentYear} Dev Neninho</p>
          <nav aria-label="Informações legais">
            <Link href="/termos-de-uso">Termos de uso</Link>
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
            <CookiePreferencesButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
