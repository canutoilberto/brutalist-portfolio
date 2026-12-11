# Portfólio de Ilberto Canuto

Portfólio pessoal de um desenvolvedor fullstack. A interface combina tipografia brutalista, pixel art e navegação por capítulos inspirada em jogos. [Acesse o site](https://neno-canuto.vercel.app/).

## O que você encontra

- Projetos demonstrativos em uma galeria horizontal, com demonstrações navegáveis e links para os repositórios públicos.
- Trajetória profissional e painel de tecnologias organizado por categorias.
- Navegação por teclado e toque, temas claro e escuro e suporte à preferência por movimento reduzido.
- Contato direto por e-mail e LinkedIn, com opção de copiar o endereço.

## Tecnologias

A aplicação usa **Next.js 15** com App Router, **React 19** e **TypeScript**. A interface combina Tailwind CSS, Radix UI e Lucide.

## Execução local

Use Node.js e pnpm. Os comandos foram validados com Node.js 24 e pnpm 11.

```bash
git clone https://github.com/canutoilberto/brutalist-portfolio.git
cd brutalist-portfolio
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Após iniciar o servidor, abra [http://localhost:3000](http://localhost:3000).

## Estrutura do repositório

| Caminho | Responsabilidade |
| --- | --- |
| [`app/`](app/) | Páginas, estilos e favicon. |
| [`components/`](components/) | Navegação, seções do portfólio e elementos de interface. |
| [`lib/`](lib/) | Configuração dos capítulos. |
| [`public/`](public/) | Retrato, imagens dos projetos e ícones das tecnologias. |
| [`tests/`](tests/) | Testes de regressão do HTML gerado na compilação. |

## Build e testes

```bash
pnpm build
node --test tests/header.test.mjs
```

Os testes leem o HTML gerado pelo build. Para executar a versão compilada localmente, use `pnpm start`.

## Créditos

Os logotipos da seção de tecnologias vêm do Devicon. [Licença MIT dos ícones](public/stack-icons.LICENSE.txt)
