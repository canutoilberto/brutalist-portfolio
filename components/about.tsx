export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="portfolio-section">
      <div className="portfolio-shell portfolio-about">
        <div>
          <p className="portfolio-section-label">Sobre mim</p>
          <h2 id="about-title" className="portfolio-section-title">Por trás do código.</h2>
          <p className="portfolio-section-intro">
            Sou Ilberto Canuto, desenvolvedor fullstack. Trabalho com aplicações web e móveis e gosto de
            acompanhar um projeto de ponta a ponta, da interface à entrega.
          </p>
          <p className="portfolio-section-intro">
            Busco projetos que melhorem a experiência das pessoas e me permitam evoluir como desenvolvedor.
          </p>
        </div>

        <div className="portfolio-timeline">
          <h3>Trajetória</h3>
          <ol>
            <li>
              <p className="portfolio-mono">Desde 2022</p>
              <h4>Rede Paraíba de Comunicação</h4>
              <p>Desenvolvedor fullstack em aplicações web e móveis com React, Next.js, Node.js, Docker e WordPress.</p>
            </li>
            <li>
              <p className="portfolio-mono">2022</p>
              <h4>Análise e Desenvolvimento de Sistemas</h4>
              <p>UNINASSAU. Formação complementada por cursos de desenvolvimento web, arquitetura de software e métodos ágeis.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
