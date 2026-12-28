# CLAUDE.md — web

Regras do projeto estão no [CLAUDE.md da raiz](../CLAUDE.md). Aqui ficam só os comandos e o que é específico do front.

## Comandos

Rode dentro de `web/`. Exige Node 24.15 ou mais novo e npm.

| Comando                           | O que faz                                                               |
| --------------------------------- | ----------------------------------------------------------------------- |
| `npm install`                     | Instala as dependências                                                 |
| `npx playwright install chromium` | Baixa o navegador dos testes e2e (uma vez, e ao atualizar o Playwright) |
| `npm run dev`                     | Servidor de desenvolvimento em http://localhost:3000                    |
| `npm run build`                   | Gera o site estático em `out/`                                          |
| `npm start`                       | Serve a pasta `out/`                                                    |
| `npm test`                        | Testes unitários e de componente (Vitest)                               |
| `npm run test:e2e`                | Testes e2e (Playwright) sobre `out/`: rode o build antes                |
| `npm run typecheck`               | Checagem de tipos                                                       |
| `npm run lint`                    | ESLint, sem aceitar avisos                                              |
| `npm run format`                  | Formata com Prettier (`format:check` só confere)                        |
| `npm run check`                   | Tudo da definição de pronto, em sequência                               |

## Onde fica cada teste

- Unitário e componente: ao lado do arquivo, como `page.test.tsx`.
- E2E: em `e2e/`.

## Textos

[docs/conteudo.md](../docs/conteudo.md) é a fonte. Mude o texto lá primeiro e depois em `src/content/`: `pt.ts` e as traduções `en.ts` e `es.ts`. `content.test.ts` falha se uma tradução mudar um número, data ou tecnologia.

## Foto

`public/foto-perfil.webp` é uma cópia de 512 px de `acervo/foto-perfil.png`. Se a original mudar, gere de novo (em `web/`):

```sh
node -e 'require("sharp")("../acervo/foto-perfil.png").resize(512,512).webp({quality:82}).toFile("public/foto-perfil.webp")'
```

A imagem de prévia do link usa outra cópia, de 320 px em PNG (o gerador não desenha WebP):

```sh
node -e 'require("sharp")("../acervo/foto-perfil.png").resize(320,320).png({palette:true,quality:90}).toFile("src/app/og/[file]/foto.png")'
```

## Endereço do site

`SITE_URL` no build define o endereço canônico, os links entre idiomas, o sitemap e a imagem de prévia:

```sh
SITE_URL=https://exemplo.com npm run build
```

Sem ela o build funciona, mas a prévia do link aponta para `localhost` e o sitemap sai vazio.

## Versões travadas

As versões no `package.json` são exatas. Antes de subir uma destas, confira se a restrição ainda vale:

| Pacote       | Fica em        | Motivo (em 28/12/2026)                                                             |
| ------------ | -------------- | ---------------------------------------------------------------------------------- |
| `typescript` | 6.0            | `eslint-config-next` 16.5 exige TypeScript menor que 6.1                           |
| `eslint`     | 9              | Plugins usados pelo `eslint-config-next` não aceitam a 10. A 9 já está sem suporte |
| `react`      | menor que 19.4 | Limite do `@react-three/fiber` 9                                                   |
