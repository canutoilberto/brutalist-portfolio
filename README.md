# Portfólio de Ilberto Canuto

Portfólio pessoal de um desenvolvedor fullstack. A interface combina tipografia brutalista, pixel art e navegação por capítulos inspirada em jogos. [Acesse o site](https://neno-canuto.vercel.app/).

## O que você encontra

- Projetos demonstrativos em uma galeria horizontal, com links para o código e a versão navegável.
- Trajetória profissional e painel de tecnologias organizado por categorias.
- Navegação por teclado e toque, temas claro e escuro e suporte à preferência por movimento reduzido.
- Formulário de contato com proteção antispam e preferências de cookies acessíveis pelo rodapé.

## Tecnologias

A aplicação usa **Next.js 15** com App Router, **React 19** e **TypeScript**. A interface combina Tailwind CSS, Radix UI e Lucide. O formulário usa Nodemailer para envio por SMTP e reCAPTCHA v3 para verificação antispam.

## Execução local

Use Node.js e pnpm. Os comandos foram validados com Node.js 24 e pnpm 11.

```bash
git clone https://github.com/canutoilberto/brutalist-portfolio.git
cd brutalist-portfolio
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Após iniciar o servidor, abra [http://localhost:3000](http://localhost:3000).

### Formulário de contato

A navegação e a galeria funcionam sem configurar serviços externos. Para habilitar o envio pelo formulário, crie `.env.local` na raiz com as variáveis abaixo.

| Variável | Uso |
| --- | --- |
| `RECAPTCHA_SECRET_KEY` | Chave privada do reCAPTCHA v3 correspondente à chave pública usada no cliente. |
| `SMTP_HOST` | Endereço do servidor SMTP. |
| `SMTP_PORT` | Porta informada pelo provedor SMTP para a conexão configurada. |
| `SMTP_USER` | Usuário SMTP. |
| `SMTP_PASS` | Senha SMTP. |
| `CONTACT_EMAIL` | Endereço que recebe as mensagens enviadas pelo formulário. |

Ao usar credenciais próprias, autorize o domínio no reCAPTCHA e ajuste a chave pública em [`lib/recaptcha.ts`](lib/recaptcha.ts). Mantenha as credenciais privadas nas variáveis do ambiente.

O formulário envia para `POST /api/contact`. O navegador carrega a verificação do Google quando o visitante a permite e tenta enviar uma mensagem. A preferência fica salva no navegador e pode ser revisada no rodapé. [Política de Privacidade](https://neno-canuto.vercel.app/politica-de-privacidade#cookies)

## Estrutura do repositório

| Caminho | Responsabilidade |
| --- | --- |
| [`app/`](app/) | Páginas, estilos, favicon e rota de contato. |
| [`components/`](components/) | Navegação, seções do portfólio e elementos de interface. |
| [`lib/`](lib/) | Configuração dos capítulos e integração cliente com reCAPTCHA. |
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
