# Design system — Dark tech

Ponto de partida. Os valores podem mudar quando forem vistos na tela (fases 2 e 5).

## Cores

| Token | Valor | Uso |
|---|---|---|
| `background` | `#05070D` | Fundo da página |
| `surface` | `#0D1220` | Cartões e painéis (com transparência e desfoque) |
| `border` | `#1E293B` | Bordas |
| `foreground` | `#E6EDF7` | Texto principal |
| `muted` | `#94A3B8` | Texto secundário |
| `primary` | `#22D3EE` | Ciano: destaques, links, foco |
| `accent` | `#3B82F6` | Azul: brilhos e gradientes |
| `success` | `#34D399` | Números de ganho |

Só tema escuro na primeira versão. Conferir o contraste (mínimo 4,5:1 para texto) ao aplicar.

## Fonte

- **Geist Sans** para textos e títulos.
- **Geist Mono** só para tecnologias. Números e datas ficam em Geist Sans.

## Componentes

| Componente | Uso |
|---|---|
| Barra de navegação | Âncoras das seções e seletor de idioma |
| Item da linha do tempo | Empresa, cargo, período e detalhes que abrem |
| Etiqueta de tecnologia | Nome em fonte mono |
| Botão | Primário (ciano) e secundário (contorno) |

## Seções, na ordem

| # | Seção | Conteúdo |
|---|---|---|
| 1 | Topo | Foto, nome, cargo, frase, contatos e cena 3D |
| 2 | Experiência | Linha do tempo |
| 3 | Competências | Constelação 3D (computador) ou lista (celular) |
| 4 | Formação | Cursos, certificações e idiomas falados |
| 5 | Contato | E-mail, LinkedIn e GitHub |

## Cena 3D

**Ideia:** um sistema distribuído vivo, que representa o trabalho de arquitetura.

- Nós em 3D (API, fila, banco, nuvem, app) ligados por linhas.
- Partículas percorrem as linhas, como mensagens.
- Em telas largas, os nós contornam a foto; no celular, o grafo fica em pé, atrás do topo, mais apagado.
- A câmera gira levemente com o ponteiro e se afasta com a rolagem.
- Brilho suave, feito no shader das partículas, sem pós-processamento; o texto continua sendo o foco, com contraste garantido.

## Movimento

- Seções surgem ao entrar na tela.
- Transições curtas (200 a 600 ms); nada que prenda a rolagem.
- Com "reduzir movimento": sem animação, fundo estático.

## Sugestões em avaliação

Ainda não valem. Gabriel decide ao ver a sugestão ou o resultado.

| Hoje | Sugestão | Motivo |
|---|---|---|
| Todas as seções surgem com animação | Animar só a entrada do topo; o resto aparece direto | Um momento marcante chama mais atenção que o mesmo efeito repetido, e a leitura fica mais rápida |

## Desempenho

- A cena carrega depois do texto e pausa fora da tela ou com a aba oculta.
- No celular: menos partículas e menor resolução.
- Sem WebGL: imagem ou gradiente estático.

## Responsividade e acessibilidade

- Conferir em 360, 768 e 1280 px e com zoom de 200%.
- Tudo alcançável pelo teclado, com foco visível.
- Alvos de toque de pelo menos 44 px.
- A cena 3D é decorativa (escondida de leitores de tela).
- A constelação sempre tem a lista equivalente em texto.
- A constelação aparece a partir de 1024 px com mouse; há um botão para trocar pela lista. Com "reduzir movimento" ou sem WebGL, só a lista.
