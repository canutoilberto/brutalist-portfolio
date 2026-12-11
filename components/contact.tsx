import { ArrowUpRight, Linkedin } from "lucide-react";
import CopyEmail from "./copy-email";

const email = "canutoilberto@gmail.com";

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="portfolio-section portfolio-contact">
      <div className="portfolio-shell portfolio-contact-grid">
        <div>
          <p className="portfolio-section-label">Contato</p>
          <h2 id="contact-title" className="portfolio-section-title">Vamos conversar.</h2>
          <p className="portfolio-section-intro">Quer conversar sobre um projeto ou uma oportunidade? Me escreva.</p>
        </div>
        <div className="portfolio-contact-card">
          <a className="portfolio-contact-email" href={`mailto:${email}`}>
            <span>{email}</span><ArrowUpRight aria-hidden="true" />
          </a>
          <div className="portfolio-contact-actions">
            <CopyEmail email={email} />
            <a className="portfolio-text-link" href="https://www.linkedin.com/in/ilberto-canuto-469422212/">
              <Linkedin aria-hidden="true" size={18} /> Conversar no LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
