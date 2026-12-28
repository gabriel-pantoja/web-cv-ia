# CLAUDE.md

Contexto global do Web CV. Aqui fica o que vale para o projeto inteiro.

| Arquivo | Conteúdo |
|---|---|
| `CLAUDE.md` (este) | Produto, estrutura, convenções e processo |
| [docs/project-plan.md](docs/project-plan.md) | Onde estamos, escopo, regras, decisões e fases |
| [docs/conteudo.md](docs/conteudo.md) | Fonte única dos textos do currículo e das informações a confirmar |
| [docs/design-system.md](docs/design-system.md) | Cores, fonte, componentes, seções, cena 3D, movimento e acessibilidade |
| [acervo/](acervo/README.md) | Material original: currículo, perfil do LinkedIn e foto. `docs/` fica só com documentos do projeto |
| `.claude/skills/` | Guias de design, React/Next e Three.js, de terceiros. Este arquivo e o design system têm precedência |

## Visão geral

Web CV de Gabriel Pantoja: uma página, com visual 3D, para recrutadores técnicos e pessoas de tecnologia entenderem em menos de 1 minuto a trajetória de Gabriel.

## Situação atual

A fase atual está no [plano](docs/project-plan.md#onde-estamos). **Começar uma fase nova, instalar skills ou sair do escopo só quando Gabriel pedir.**

## Stack

Next.js (export estático) · React 19 · React Three Fiber · drei · Three.js · Tailwind 4 · Motion · TypeScript. Sem API e sem banco.

`@react-three/fiber` 9 exige React >=19 <19.4: confira antes de atualizar o React.

## Estrutura

```
web_cv/
  acervo/                 # material original
  docs/                   # documentos do projeto
  web/src/
    app/                  # rotas: / (PT), /en, /es
    content/              # tipos + pt.ts, en.ts, es.ts
    components/sections/  # uma seção da página por arquivo
    components/three/     # cenas 3D, carregadas só no cliente
    components/ui/        # peças genéricas
    lib/
```

`lib/`, `components/`, `en` e `es` nascem quando tiverem conteúdo.

## Convenções

- Código (arquivos, componentes, variáveis) em inglês; documentação em português do Brasil.
- Nenhum texto de tela fixo em componente: tudo vem de `content/`.
- Os três idiomas seguem o mesmo tipo, para nenhum ficar com campo faltando.
- `components/three/` não contém texto do currículo, e as seções não dependem do 3D para funcionar.
- Fatos do currículo saem de [docs/conteudo.md](docs/conteudo.md). Não inventar número, cargo, data ou tecnologia; na dúvida, registrar em "A confirmar".

## Privacidade

- O site mostra só LinkedIn, GitHub e e-mail.
- Telefone não aparece no site, no HTML gerado, nos metadados nem em arquivo versionado.
- Os PDFs contêm o telefone: ficam no `.gitignore` e nunca vão para `web/public/`.
- O site não oferece PDF para baixar.

## Requisitos de qualidade

- O texto aparece antes de o 3D carregar.
- Sem WebGL ou com "reduzir movimento", o site continua completo, com fundo estático.
- Lighthouse 90+ em desempenho, acessibilidade, boas práticas e SEO.

## Princípios

- **Responsabilidade única:** cada componente e função tem um foco claro.
- **TypeScript estrito.**
- **Testes em pirâmide:** unitários (Vitest), componentes (Testing Library) e e2e (Playwright).
- Legibilidade e manutenção acima de esperteza.

## Definição de pronto

Para código, a partir da fase 2:

1. Os testes relacionados passam.
2. A suíte completa passa.
3. A checagem de tipos sai com código 0.
4. O lint passa.
5. O build funciona.

Os comandos estão em [web/CLAUDE.md](web/CLAUDE.md); `npm run check` roda tudo.

Para documentação: links funcionam, fatos batem com os PDFs e o plano está atualizado.

## Git

- Branches longas: `main` (estável) e `dev` (integração). Nunca commitar direto na `main` (exceção: o commit inicial).
- `feature/*`, `bugfix/*`, `hotfix/*`, `docs/*` saem da `dev` e voltam para ela.
- Commits curtos, explicando o porquê.
- O repositório no GitHub é público ([web-cv-ia](https://github.com/gabriel-pantoja/web-cv-ia), branch `master`): commit e envio só quando Gabriel pedir.

## Limites de escopo

- Uma fase por vez.
- Não misturar mudança cosmética com mudança funcional.
- O que surgir fora do escopo vai para o backlog do plano.

## Antes de implementar

1. Leia a fase atual no [plano](docs/project-plan.md).
2. Use as skills do projeto, em `.claude/skills/`.
3. Confira a versão no `package.json` e consulte o MCP **context7**. Se a documentação não corresponder à versão instalada, avise antes de continuar.

Ao encerrar, atualize o bloco "Onde estamos" do plano e diga o que foi consultado e o que não foi.
