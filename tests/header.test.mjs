import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const builtPages = new URL("../.next/server/app/", import.meta.url);

test("a página inicial referencia um favicon no formato ICO", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const favicon = await readFile(new URL("../app/favicon.ico", import.meta.url));

  assert.match(html, /<link\b(?=[^>]*rel="icon")(?=[^>]*href="\/favicon\.ico(?:\?[^"\s]*)?")/);
  assert.deepEqual([...favicon.subarray(0, 4)], [0, 0, 1, 0]);
  assert.ok(favicon.readUInt16LE(4) > 0);
});

test("a página inicial inclui o retrato e os destinos das ações", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");

  assert.match(html, /<h1\b[^>]*id="hero-title"/);
  assert.match(html, /<p class="portfolio-description">Desenvolvo aplicações web e mobile com Next, TypeScript e Node\.js\.<\/p>/);
  const portrait = html.match(/<img\b(?=[^>]*alt="Retrato em pixel art de Ilberto Canuto, de braços cruzados")(?=[^>]*src="\/retrato-ilberto\.webp")[^>]*>/)?.[0];
  assert.ok(portrait);
  assert.match(portrait, /\bwidth="1024"/);
  assert.match(portrait, /\bheight="1536"/);

  for (const section of ["about", "projects", "contact"]) {
    assert.ok(html.includes(`href="#${section}"`), `Ação ausente para ${section}`);
    assert.ok(html.includes(`id="${section}"`), `Seção ausente para ${section}`);
  }
});

test("o retrato principal tem um único preload responsivo de alta prioridade", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const portrait = html.match(/<img\b[^>]*class="portfolio-portrait-image"[^>]*>/)?.[0];
  const preloads = html.match(/<link\b(?=[^>]*rel="preload")[^>]*retrato-ilberto[^>]*>/g) ?? [];
  assert.ok(portrait);
  assert.equal(preloads.length, 1);
  assert.match(preloads[0], /as="image"/);
  assert.match(preloads[0], /fetchpriority="high"/i);
  assert.match(portrait, /fetchpriority="high"/i);
  assert.doesNotMatch(portrait, /loading="lazy"/);

  const candidates = portrait.match(/\bsrcset="([^"]+)"/i)?.[1];
  const sizes = portrait.match(/\bsizes="([^"]+)"/i)?.[1];
  assert.ok(candidates && sizes);
  assert.equal(preloads[0].match(/imagesrcset="([^"]+)"/i)?.[1], candidates);
  assert.equal(preloads[0].match(/imagesizes="([^"]+)"/i)?.[1], sizes);
  assert.match(candidates, / 360w\b/);
  assert.match(candidates, / 1024w\b/);
  for (const candidate of candidates.split(", ")) {
    const [path, width] = candidate.split(" ");
    assert.match(path, /^\/retrato-ilberto-\d+\.webp$/);
    assert.equal(width, path.match(/\d+/)[0] + "w");
    const image = await readFile(new URL(path.slice(1), new URL("../public/", import.meta.url)));
    assert.ok(image.length > 0 && image.length < 220 * 1024, path);
  }
});

test("o menu nas páginas jurídicas direciona para as seções da página inicial", async () => {
  for (const route of ["politica-de-privacidade", "termos-de-uso"]) {
    const html = await readFile(new URL(`${route}.html`, builtPages), "utf8");
    const nav = html.match(/<nav\b[^>]*id="portfolio-navigation"[^>]*>[\s\S]*?<\/nav>/)?.[0];

    assert.ok(nav, `Navegação principal ausente em ${route}`);
    assert.match(html, /<button\b(?=[^>]*aria-controls="portfolio-navigation")(?=[^>]*aria-expanded="false")/);

    for (const section of ["home", "about", "skills", "projects", "contact"]) {
      assert.ok(nav.includes(`href="/#${section}"`), `Link ausente para ${section} em ${route}`);
    }
  }
});

test("a navegação acompanha a ordem dos capítulos e oferece atalho para o conteúdo", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const chapters = ["home", "projects", "about", "skills", "contact"];
  const nav = html.match(/<nav\b[^>]*id="portfolio-navigation"[^>]*>[\s\S]*?<\/nav>/)?.[0];

  assert.ok(nav);
  assert.deepEqual([...nav.matchAll(/href="\/#([^"]+)"/g)].map((match) => match[1]), chapters);
  assert.deepEqual([...html.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*tabindex="-1"/g)].map((match) => match[1]), chapters);
  assert.match(html, /href="#conteudo"/);
  assert.match(html, /<main\b[^>]*id="conteudo"[^>]*tabindex="-1"/);
});

test("o link Voltar ao início inclui uma ilustração decorativa", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const backTop = html.match(/<a\b(?=[^>]*href="\/#home")(?=[^>]*class="portfolio-back-top")[^>]*>[\s\S]*?<\/a>/)?.[0];

  assert.ok(backTop);
  assert.match(backTop, /<span aria-hidden="true" class="portfolio-back-top-portrait">/);
  assert.match(backTop, /<img\b(?=[^>]*alt="")(?=[^>]*src="\/retrato-voltar-ao-inicio\.webp")/);
  assert.match(backTop, /Voltar ao início/);
});

test("a galeria tem controles identificados e os sete projetos no HTML", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const gallery = html.match(/<ol\b[^>]*id="project-gallery"[^>]*>[\s\S]*?<\/ol>/)?.[0];

  assert.ok(gallery);
  assert.match(gallery, /tabindex="0"/);
  assert.equal([...gallery.matchAll(/<article>/g)].length, 7);
  assert.equal([...gallery.matchAll(/src="\/projetos\/[^"]+\.webp"/g)].length, 7);
  const cotidiano = gallery.match(/<article>[\s\S]*?<\/article>/)?.[0];
  assert.ok(cotidiano);
  assert.match(cotidiano, /<h3>Cotidiano PB<\/h3>/);
  assert.match(cotidiano, /href="https:\/\/cotidianopb\.vercel\.app\/"/);
  assert.doesNotMatch(cotidiano, /href="https:\/\/github\.com/);
  for (const label of ["Projeto anterior", "Próximo projeto"]) {
    assert.match(html, new RegExp(`<button\\b(?=[^>]*aria-label="${label}")(?=[^>]*aria-controls="project-gallery")`));
  }
});

test("a galeria oferece imagens responsivas com carregamento sob demanda", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const images = html.match(/<img\b[^>]*src="\/projetos\/[^"]+"[^>]*>/g) ?? [];
  assert.equal(images.length, 7);
  const publicDir = new URL("../public/", import.meta.url);

  for (const image of images) {
    assert.match(image, /loading="lazy"/);
    assert.match(image, /sizes="auto, [^"]+"/);
    const base = image.match(/src="\/projetos\/([\w-]+)\.webp"/)[1];
    const candidates = image.match(/srcset="([^"]+)"/i)[1].split(", ");
    for (const width of [384, 640, 960, 1260]) {
      const file = width === 1260 ? base : `${base}-${width}`;
      const path = `projetos/${file}.webp`;
      assert.ok(candidates.includes(`/${path} ${width}w`), path);
      const bytes = await readFile(new URL(path, publicDir));
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
    }
  }
});

test("o build incorpora a fonte Pixelify sem encadear outra folha de estilos", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const styles = html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="\/_next\/(static\/css\/[\w.-]+\.css)"/g);
  const css = await Promise.all(Array.from(styles, ([, path]) =>
    readFile(new URL(path, new URL("../../", builtPages)), "utf8")
  ));
  assert.match(css.join("\n"), /@font-face\s*\{[^}]*Pixelify Sans/i);
  assert.doesNotMatch(css.join("\n"), /@import[^;]*pixelify-sans\.css/i);
});

test("a seção Minha stack aponta para ícones locais e inclui GitLab em Ferramentas", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const sprite = await readFile(new URL("../public/stack-icons.svg", import.meta.url), "utf8");
  const tools = html.match(/<ul\b[^>]*aria-label="Tecnologias de Ferramentas"[^>]*>[\s\S]*?<\/ul>/)?.[0];
  const symbols = new Set([...sprite.matchAll(/<symbol\b[^>]*id="([^"]+)"/g)].map((match) => match[1]));
  const references = new Set([...html.matchAll(/href="\/stack-icons\.svg#([^"]+)"/g)].map((match) => match[1]));

  assert.ok(tools);
  assert.match(tools, /<li><span[^>]*aria-hidden="true"[^>]*>.*?<use href="\/stack-icons\.svg#gitlab"><\/use>.*?<\/span>GitLab<\/li>/);
  assert.deepEqual(references, symbols);
});

test("o contato oferece e-mail e LinkedIn sem formulário", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");
  const contact = html.match(/<section\b[^>]*id="contact"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(contact);
  assert.match(contact, /href="mailto:canutoilberto@gmail\.com"/);
  assert.match(contact, /Copiar e-mail/);
  assert.match(contact, /role="status"/);
  assert.match(contact, /href="https:\/\/www\.linkedin\.com\/in\/ilberto-canuto-469422212\/"/);
  assert.doesNotMatch(contact, /<form\b/);
});

test("o rodapé aponta para as informações sobre armazenamento local", async () => {
  for (const route of ["index", "politica-de-privacidade", "termos-de-uso"]) {
    const html = await readFile(new URL(`${route}.html`, builtPages), "utf8");
    const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];

    assert.ok(footer);
    assert.match(footer, /href="\/politica-de-privacidade#cookies"/);
    assert.doesNotMatch(html, /<script\b[^>]*src="https:\/\/www\.google\.com\/recaptcha\//);
  }

  const privacy = await readFile(new URL("politica-de-privacidade.html", builtPages), "utf8");
  const cookies = privacy.match(/<section\b[^>]*id="cookies"[^>]*>[\s\S]*?<\/section>/)?.[0];

  assert.ok(cookies);
  assert.match(cookies, /tema claro e escuro/);
});
