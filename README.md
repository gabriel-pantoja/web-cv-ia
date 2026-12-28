# Web CV — Gabriel Pantoja

Currículo web de uma página, com visual 3D, em português, inglês e espanhol. A ideia é que um recrutador técnico entenda a trajetória em menos de 1 minuto.

- Site estático, sem API e sem banco de dados.
- O texto aparece antes do 3D; sem WebGL ou com "reduzir movimento", a página continua completa.

## Stack

Next.js 16 (export estático) · React 19 · React Three Fiber e Three.js · Tailwind 4 · Motion · TypeScript · Vitest, Testing Library e Playwright

## Como rodar

Exige Node 24.15 ou mais novo. Os comandos rodam dentro de `web/`:

```sh
npm install
npm run dev     # desenvolvimento em http://localhost:3000
npm run build   # gera o site em out/
npm start       # serve a pasta out/
```

Para rodar tudo (formatação, lint, tipos, testes, build e e2e):

```sh
npx playwright install chromium   # só na primeira vez
npm run check
```

## Publicação

Gere o site com o endereço real e envie o conteúdo de `web/out/` para a hospedagem:

```sh
SITE_URL=https://seu-dominio npm run build
```

Sem `SITE_URL`, a prévia do link aponta para `localhost` e o sitemap sai vazio.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| [`web/`](web/CLAUDE.md) | Aplicação e comandos |
| [`docs/conteudo.md`](docs/conteudo.md) | Fonte dos textos do currículo |
| [`docs/design-system.md`](docs/design-system.md) | Cores, fonte, cena 3D e acessibilidade |
| [`docs/project-plan.md`](docs/project-plan.md) | Escopo, decisões e fases |
| [`acervo/`](acervo/README.md) | Material original |
| [`CLAUDE.md`](CLAUDE.md) | Convenções do projeto |

## Créditos

O projeto foi desenvolvido com apoio do Claude Code. As skills em `.claude/skills/` são de terceiros:

| Skill | Origem |
|---|---|
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) |
| `vercel-react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| `threejs-*` | [cloudai-x/threejs-skills](https://github.com/cloudai-x/threejs-skills) |
