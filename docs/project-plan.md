# Web CV — Planejamento do Projeto

## Onde estamos

- **Fase atual:** 1 — Organização e fundamentos
- **Feito:** documentação (plano, `CLAUDE.md`, conteúdo e design system)
- **Próximo passo:** Gabriel revisar os documentos e pedir o início da fase 2. Nenhum código até lá

Atualize este bloco e as caixas da fase ao concluir cada tarefa.

## 1. Visão geral

Currículo web para recrutadores técnicos e pessoas de tecnologia, que mostra as conquistas em menos de 1 minuto e impressiona pelo visual 3D.

**Stack:** Next.js (estático) · React Three Fiber · Tailwind 4 · TypeScript

## 2. Primeira versão (MVP)

- Uma página com: topo com cena 3D, conquistas, experiência, competências, formação e contato
- Português, inglês e espanhol
- Contato por LinkedIn e e-mail
- Funciona no celular e no computador

**Fora do MVP:** PDF para baixar, telefone ou WhatsApp, formulário de contato, blog, área administrativa, API e banco de dados.

## 3. Regras

- O recrutador entende quem é Gabriel e vê os números sem precisar interagir.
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
| Contatos | LinkedIn e e-mail | Evita expor o telefone |
| NEMAG | Sênior e depois Tech Lead, como no LinkedIn | Mostra a promoção |
| Deploy | A decidir | |

### Versões de partida

Consultadas no npm em 28/12/2026; ainda não instaladas.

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
- [x] Documentos do Organization movidos para `docs/reference/`
- [x] `CLAUDE.md`, plano, [conteúdo](conteudo.md) e [design system](design-system.md)
- [ ] Documentos revisados por Gabriel
- [x] Divergências entre os PDFs [confirmadas](conteudo.md#confirmado-em-28122026)
- [x] `git init` com `main` e `dev`, e `.gitignore` com os PDFs
- [x] Skills lidas e instaladas

#### Fase 2 — Fundação do front
- [ ] Projeto `web/` com export estático
- [ ] TypeScript estrito, lint, formatação e testes
- [ ] Tailwind com os tokens do design system
- [ ] `web/CLAUDE.md` com os comandos

#### Fase 3 — Conteúdo
- [ ] Tipos do currículo em `content/`
- [ ] `pt.ts` a partir de [conteudo.md](conteudo.md)

#### Fase 4 — Página sem 3D
- [ ] Topo e navegação
- [ ] Conquistas
- [ ] Experiência
- [ ] Competências
- [ ] Formação e contato
- [ ] Responsividade e acessibilidade

#### Fase 5 — Cena 3D do topo
- [ ] Cena do sistema distribuído
- [ ] Reação à rolagem e ao ponteiro
- [ ] Alternativa estática (sem WebGL ou movimento reduzido) e versão leve no celular

#### Fase 6 — Animações e constelação
- [ ] Entrada das seções e contagem dos números
- [ ] Constelação 3D de competências (no celular, lista)

#### Fase 7 — Idiomas
- [ ] `en.ts` e `es.ts`, revisados por Gabriel
- [ ] Rotas `/en` e `/es` e seletor de idioma

#### Fase 8 — Acabamento
- [ ] Desempenho e acessibilidade (metas do Lighthouse)
- [ ] SEO, metadados e imagem de prévia do link

#### Fase 9 — Deploy
- [ ] Escolher onde publicar e se usa `pantoja.dev`
- [ ] Publicar

## 6. Backlog

Ideias fora do escopo da tarefa do momento. Cada item vira uma tarefa separada.

- [ ] Seção de projetos ou link do GitHub
- [ ] Foto profissional
- [ ] PDF para baixar, gerado sem telefone
