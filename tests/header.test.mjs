import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const builtPages = new URL("../.next/server/app/", import.meta.url);

test("a página inicial inclui o retrato e os destinos das ações", async () => {
  const html = await readFile(new URL("index.html", builtPages), "utf8");

  assert.match(html, /<h1\b[^>]*id="hero-title"/);
  assert.match(html, /<img\b(?=[^>]*alt="Retrato em pixel art de Ilberto Canuto[^"]*")(?=[^>]*src="\/retrato-ilberto\.webp")[^>]*>/);

  for (const section of ["about", "projects", "contact"]) {
    assert.ok(html.includes(`href="#${section}"`), `Ação ausente para ${section}`);
    assert.ok(html.includes(`id="${section}"`), `Seção ausente para ${section}`);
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
