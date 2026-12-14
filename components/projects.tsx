"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Cotidiano PB",
    description: "Redesign do portal de notícias de João Pessoa e da Paraíba, com conteúdo do WordPress.",
    image: "/projetos/cotidiano-pb.webp",
    imageHeight: 784,
    tags: ["Next.js", "WordPress", "Tailwind CSS", "GSAP"],
    demoLink: "https://cotidianopb.vercel.app/",
  },
  {
    title: "E-sports Center",
    description: "Plataforma de notícias sobre e-sports.",
    image: "/projetos/e-sports-center.webp",
    imageHeight: 784,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    demoLink: "https://esports-agency.vercel.app/",
    repoLink: "https://github.com/canutoilberto/esports-agency",
  },
  {
    title: "Ink Steellers",
    description: "Site para um estúdio de tatuagem.",
    image: "/projetos/ink-steellers.webp",
    imageHeight: 784,
    tags: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS", "GSAP"],
    demoLink: "https://ink-steellers.vercel.app/",
    repoLink: "https://github.com/canutoilberto/ink",
  },
  {
    title: "TravelSite",
    description: "Site para uma agência especializada em viagens e experiências.",
    image: "/projetos/travel.webp",
    imageHeight: 784,
    tags: ["React", "TypeScript", "Vercel", "Tailwind CSS"],
    demoLink: "https://travel-site-sable.vercel.app/",
    repoLink: "https://github.com/canutoilberto/travel-site",
  },
  {
    title: "Luxe Cars",
    description: "Plataforma de locação de veículos de luxo.",
    image: "/projetos/luxe-cars.webp",
    imageHeight: 784,
    tags: ["React", "TypeScript", "Vercel", "Tailwind CSS"],
    demoLink: "https://luxecars.vercel.app/",
    repoLink: "https://github.com/canutoilberto/luxecars",
  },
  {
    title: "Lojinha",
    description: "Sistema de e-commerce.",
    image: "/projetos/lojinha.webp",
    imageHeight: 604,
    tags: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS", "MantineUI"],
    demoLink: "https://lojinha-blue.vercel.app/",
    repoLink: "https://github.com/canutoilberto/lojinha-app",
  },
  {
    title: "Gestão de estoque",
    description: "Sistema de gestão de estoque.",
    image: "/projetos/estoque.webp",
    imageHeight: 604,
    tags: ["Next.js", "Vercel", "Tailwind CSS", "MantineUI"],
    demoLink: "https://controle-estoque-plum.vercel.app/",
    repoLink: "https://github.com/canutoilberto/controle_estoque",
  },
];

function projectSrcSet(image: string) {
  const base = image.replace(/\.webp$/, "");
  return `${base}-384.webp 384w, ${base}-640.webp 640w, ${base}-960.webp 960w, ${image} 1260w`;
}

export default function Projects() {
  const trackRef = useRef<HTMLOListElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const position = String(activeProject + 1).padStart(2, "0");

  function moveTo(index: number) {
    const track = trackRef.current;
    const project = track?.children[index];

    if (project instanceof HTMLElement) {
      track?.scrollTo({ left: project.offsetLeft });
    }
  }

  function updateActiveProject(track: HTMLOListElement) {
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    const step = second.offsetLeft - first.offsetLeft;
    const nearest = Math.round(track.scrollLeft / step);
    setActiveProject(Math.max(0, Math.min(projects.length - 1, nearest)));
  }

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="portfolio-section portfolio-projects">
      <div className="portfolio-shell">
        <div className="portfolio-section-heading">
          <div>
            <h2 id="projects-title" className="portfolio-section-title">Projetos.</h2>
            <p className="portfolio-section-intro">Explore os projetos e suas demonstrações.</p>
          </div>

          <div className="portfolio-gallery-controls">
            <div className="portfolio-gallery-position">
              <span className="portfolio-gallery-count portfolio-mono" aria-live="polite">
                <span className="sr-only">Projeto {activeProject + 1} de {projects.length}</span>
                <span aria-hidden="true">{position} / {String(projects.length).padStart(2, "0")}</span>
              </span>
              <span aria-hidden="true" className="portfolio-gallery-meter">
                {projects.map((project, index) => (
                  <span key={project.title} data-reached={index <= activeProject} />
                ))}
              </span>
            </div>
            <button
              type="button"
              className="portfolio-square-button"
              aria-label="Projeto anterior"
              aria-controls="project-gallery"
              aria-disabled={activeProject === 0}
              onClick={() => moveTo(activeProject - 1)}
            >
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <button
              type="button"
              className="portfolio-square-button"
              aria-label="Próximo projeto"
              aria-controls="project-gallery"
              aria-disabled={activeProject === projects.length - 1}
              onClick={() => moveTo(activeProject + 1)}
            >
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </div>
        </div>

        <ol
          id="project-gallery"
          ref={trackRef}
          tabIndex={0}
          aria-label="Galeria horizontal de projetos"
          aria-describedby="project-gallery-instructions"
          className="portfolio-gallery"
          onScroll={(event) => updateActiveProject(event.currentTarget)}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              moveTo(activeProject + (event.key === "ArrowRight" ? 1 : -1));
            }
          }}
        >
          {projects.map((project) => (
            <li key={project.title} className="portfolio-project-slide">
              <article>
                <div className="portfolio-project-image">
                  <img
                    src={project.image}
                    srcSet={projectSrcSet(project.image)}
                    sizes="auto, min(85vw - 2.125rem, 34rem)"
                    alt=""
                    height={project.imageHeight}
                    width={1260}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                  />
                </div>
                <div className="portfolio-project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="portfolio-project-tags" aria-label="Tecnologias">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="portfolio-project-links">
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Código de ${project.title}`}
                      >
                        <Github aria-hidden="true" size={17} /> Código
                      </a>
                    )}
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Demo de ${project.title}`}
                    >
                      <ExternalLink aria-hidden="true" size={17} /> Demo
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <p id="project-gallery-instructions" className="sr-only">
          Use as setas esquerda e direita quando a galeria estiver em foco ou os botões de navegação.
        </p>

        <div className="portfolio-gallery-foot">
          <p className="portfolio-mono">Deslize para explorar</p>
          <a href="https://github.com/canutoilberto" target="_blank" rel="noopener noreferrer" className="portfolio-text-link">
            <Github aria-hidden="true" size={18} /> Mais no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
