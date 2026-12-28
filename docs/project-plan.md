# Web CV — Planejamento do Projeto

## Onde estamos

- **Fase atual:** nenhuma: as 8 fases estão concluídas
- **Feito:** fundação do front ([comandos](../web/CLAUDE.md)), conteúdo em português a página completa em texto, a cena 3D do topo, as animações, a constelação, as páginas em inglês e espanhol, o ícone, os metadados, a prévia do link, o sitemap e o `robots.txt`
- **Próximo passo:** nada pendente nesta versão; ideias no [backlog](#6-backlog)

Atualize este bloco e as caixas da fase ao concluir cada tarefa.

## 1. Visão geral

Currículo web para recrutadores técnicos e pessoas de tecnologia, que mostra a trajetória em menos de 1 minuto e impressiona pelo visual 3D.

**Stack:** Next.js (estático) · React Three Fiber · Tailwind 4 · TypeScript

## 2. Primeira versão (MVP)

- Uma página com: topo com cena 3D, experiência, competências, formação e contato
- Português, inglês e espanhol
- Contato por LinkedIn, GitHub e e-mail
- Funciona no celular e no computador

**Fora do MVP:** PDF para baixar, telefone ou WhatsApp, formulário de contato, blog, área administrativa, API e banco de dados.

## 3. Regras

- O recrutador entende quem é Gabriel sem precisar interagir.
- Todo número exibido é um que Gabriel consegue explicar numa entrevista.
- O 3D enfeita e reforça; nunca é o único caminho para uma informação.
- Os três idiomas têm o mesmo conteúdo. O português é o padrão.
- Privacidade: veja o [CLAUDE.md](../CLAUDE.md#privacidade).

## 4. Decisões

Tomadas na entrevista de 28/12/2026.

| Tema | Decisão | Motivo |
|---|---|---|
| Front | Next.js com export estático | SEO, prévia do link e hospedagem simples |
| 3D | React Three Fiber | Ecossistema 3D mais completo entre as opções avaliadas |
| Formato | Híbrido: cena no topo que reage à rolagem, conteúdo em texto | Impressiona sem atrapalhar a leitura |
| Visual | Dark tech | Combina com o público técnico |
| Idiomas | PT, EN e ES, sem biblioteca de tradução | Conteúdo pequeno e tipado |
| Contatos | LinkedIn, GitHub e e-mail | Evita expor o telefone |
| NEMAG | Sênior e depois Tech Lead, como no LinkedIn | Mostra a promoção |
| Conquistas | Seção removida do site, a pedido (28/12/2026) | Decisão de Gabriel |
| Publicação | Fora do plano | Gabriel decide quando for a hora; não perguntar antes |

### Versões de partida

Consultadas no npm em 28/12/2026. Instalados `next`, `react`, `@react-three/fiber`, `three` e `motion`. O `drei` não foi necessário até agora.

| Pacote | Versão |
|---|---|
| `next` | 16.5 |
| `react` | 19.3 |
| `@react-three/fiber` | 9.8 |
| `@react-three/drei` | 10.7 |
| `three` | 0.188 |

### Ferramentas de apoio

Node 24 já instalado; MCP context7 disponível.

Skills em `.claude/skills/`, de terceiros, copiadas em 28/12/2026. Antes de atualizar, **ler o que mudou**.

| Skill | Para quê | Origem (commit) |
|---|---|---|
| `frontend-design` | Qualidade visual | `anthropics/skills` (719bc4d) |
| `vercel-react-best-practices` | React e Next | `vercel-labs/agent-skills` (18e8440) |
| `threejs-fundamentals` | Base 3D | `cloudai-x/threejs-skills` (9dd1234) |
| `threejs-shaders` | Partículas | idem |
| `threejs-postprocessing` | Brilho | idem |
| `threejs-react-three-fiber` | React Three Fiber | idem |

## 5. Fases

Uma por vez. Fase com código só termina com a [definição de pronto](../CLAUDE.md#definição-de-pronto).

#### Fase 1 — Organização e fundamentos
- [x] `CLAUDE.md`, plano, [conteúdo](conteudo.md) e [design system](design-system.md)
- [x] Documentos revisados por Gabriel
- [x] Divergências entre os PDFs [confirmadas](conteudo.md#confirmado-em-28122026)
- [x] `git init` com `main` e `dev`, e `.gitignore` com os PDFs
- [x] Skills lidas e instaladas

#### Fase 2 — Fundação do front
- [x] Projeto `web/` com export estático
- [x] TypeScript estrito, lint, formatação e testes
- [x] Tailwind com os tokens do design system
- [x] `web/CLAUDE.md` com os comandos

#### Fase 3 — Conteúdo
- [x] Tipos do currículo em `content/`
- [x] `pt.ts` a partir de [conteudo.md](conteudo.md)

#### Fase 4 — Página sem 3D
- [x] Topo (com a foto otimizada) e navegação
- [x] Conquistas
- [x] Experiência
- [x] Competências
- [x] Formação e contato
- [x] Responsividade e acessibilidade

#### Fase 5 — Cena 3D do topo
- [x] Cena do sistema distribuído
- [x] Reação à rolagem e ao ponteiro
- [x] Alternativa estática (sem WebGL ou movimento reduzido) e versão leve no celular

#### Fase 6 — Animações e constelação
- [x] Entrada das seções e contagem dos números
- [x] Constelação 3D de competências (no celular, lista)

#### Fase 7 — Idiomas
- [x] `en.ts` e `es.ts`, revisados por Gabriel
- [x] Rotas `/en` e `/es` e seletor de idioma

#### Fase 8 — Acabamento
- [x] Desempenho e acessibilidade (metas do Lighthouse)
- [x] SEO, metadados e imagem de prévia do link

O projeto termina **pronto** ao fim da fase 8. A publicação fica fora do plano: Gabriel cuida quando for a hora.

## 6. Backlog

Ideias fora do escopo da tarefa do momento. Cada item vira uma tarefa separada.

- [ ] Seção de projetos (o link do GitHub já está no site)
- [ ] Mostrar o resumo do [conteúdo](conteudo.md#resumo) na página (já está em `pt.ts`)
- [ ] Página 404 própria: hoje é a padrão do Next, branca e em inglês
