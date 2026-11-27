# Auto Mecânica Jairo Car | Site demonstrativo

Site one-page da Auto Mecânica Jairo Car (Av. Progresso, Divinéia, São Luís - MA). HTML, CSS e JS puros, sem dependências. Fontes e ícones servidos localmente.

## Como publicar (GitHub + Vercel)
1. Extraia o .zip. A pasta já abre com `index.html`, `README.md`, `.nojekyll` e `assets`.
2. Selecione tudo (Ctrl+A) no Explorador de Arquivos e arraste para a área de upload do GitHub. O `index.html` precisa ficar na raiz do repositório.
3. Na Vercel: Add New → Project → importe o repositório → Deploy (sem framework).
4. Mande para o cliente o link oficial (`nome-do-projeto.vercel.app`).

## Onde editar
| O que mudar | Arquivo | Procure por |
|---|---|---|
| WhatsApp | index.html e assets/js/main.js | 5598982116978 |
| Horário | index.html (`hoursList`) e assets/js/main.js (`const hours`) | hoursList |
| Serviços | index.html | class="svc |
| Passos | index.html | class="tl-step |
| Galeria | index.html | class="g-item |
| Avaliações | index.html | class="rev |
| Cores | assets/css/style.css | :root |

## Receita de estilo (sorteada)
- Direção: industrial/brutalista (bordas grossas, cantos retos, sombras sólidas)  [trocado: bento já usado na Quallity]
- Fonte: Oswald (títulos) + Inter (texto)
- Preloader: engrenagem desenhando o contorno + fade
- Hero: tela cheia escura com 2 fileiras de fotos passando ao fundo (pedido do cliente) e texto centralizado
- Fundo do hero: faíscas de esmerilhadeira reagindo ao mouse
- Título: scramble de caracteres
- Seções: escala 0.92 → 1 com blur
- Serviços: lista grande com foto seguindo o mouse  [trocado: flip 3D já usado]
- Como funciona: linha vertical que se desenha na rolagem
- Galeria: scroll horizontal fixado com parallax (no celular vira carrossel arrastável)
- Avaliações: grade masonry com entrada em cascata
- Rodapé: CTA final com listras animadas
- Ritmo: rápido e seco
- Extras: mira (crosshair, reactbits) no hero, botões magnéticos, parallax nas fotos

## Fontes dos dados
Google Maps: nome, categoria, endereço, telefone, coordenadas, horário, nota 4,2 com 25 avaliações (20 de 5 estrelas), 6 avaliações transcritas como foram escritas e fotos da oficina. Instagram não encontrado.

Créditos: Font Awesome Free (licença em assets/fonts), Oswald e Inter (OFL).
