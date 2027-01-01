# Checklist de Bosses – Don't Starve Together

Ferramenta de fã para acompanhar a progressão de bosses em *Don't Starve Together*, no estilo visual do jogo: marque itens, passos de invocação e bosses derrotados enquanto joga.

## Recursos
- **Bosses** (tela inicial): abre em **Todos**, separado por fase (Começo → Endgame), com filtro por categoria (sazonais, superfície, oceano…). Cada cartão diz como o boss aparece e mostra todos os itens para invocar e quantos faltam, mesmo quando ele depende de outro boss. As outras fitas na lateral são as estações, com os bosses que só aparecem nela primeiro.
- **Ficha do boss** (`#klaus`, por exemplo): começa pelo quadro **Para invocar** (separado por etapa nos bosses longos, como o Celestial Champion) e pelos passos; depois vem o quadro **Para lutar**, com as dicas de combate, o que levar e o que ajuda. Toque em um item para contar quantos você já tem e ver a receita do que falta ou, nos itens de Avançado e Endgame, o passo a passo para conseguir. Shadow Rifts e Lunar Rifts aparecem como algo a ativar no mundo, e as lutas que travam o endgame (Shadow Pieces, Ancient Guardian, Nightmare Werepig e Ancient Fuelweaver) têm um **Como matar** em ordem. As quantidades são sugestões para 1 jogador.
- **Uma mochila por mundo**: o que você marca em um boss vale para todos.
- **Objetivos** (`#objetivos`): escolha até 3 bosses. Cada um mostra os itens para invocar, os requisitos e os passos e, embaixo, um inventário vazio como o do jogo (15 espaços, arma, head e armor). Toque em um espaço para abrir, logo acima dele, as categorias (armas, head slot, armor slot, cura e misc) e as opções de cada uma.
- **Pré-requisitos**: bosses que dependem de outros ficam bloqueados até você derrotá-los.
- **Busca** por boss ou por item.
- **Vários mundos**: cada save tem seu próprio progresso, estação, mochila e coleção de bosses derrotados.
- **Party** (`#party`): um código para todos marcarem o mesmo progresso. Cada jogador escolhe seu personagem e o que está buscando (um boss, a Pearl ou um item das Rifts); a página mostra quem busca o quê, o que falta para cada um e, embaixo, todos os bosses já conquistados por fase, com o rosto de quem está atrás de cada um.
- **Missões da Pearl** (`#missoes`): marque quais das 17 tarefas da Crabby Hermit você vai fazer e veja a lista de itens para levar à ilha. Toque em uma tarefa para ver os detalhes, as opções de itens e marcar como feita. Também mostra o nível de amizade e a Decoração pós-Lunar Rift.
- **Rifts** (`#rifts`): uma página para a Shadow Rift e outra para a Lunar Rift. Marque os equipamentos endgame que você vai fazer; ela soma os componentes (Pure Horror, Dark Tatters, Dreadstone, Pure Brilliance, Brightshade Husk) e mostra os mobs que dão cada um, com vida, onde ficam, o que soltam, quantos matar para o que falta e como matar.
- Progresso salvo no `localStorage` do navegador; **Exportar/Importar** em JSON para backup ou troca de dispositivo.

## Rodar localmente
Abra `index.html` no navegador (não precisa de build).

## Editar os bosses
Os bosses ficam em `assets/bosses.js`, os itens de invocação em `assets/items.js`, os guias de como conseguir cada um em `assets/guides.js`, como cada boss aparece, os itens de cada etapa, os equipamentos, receitas e quantidades em `assets/fights.js` (ícones em `assets/img/gear/`; a lista `SLOTS` define os itens de cada categoria do inventário), a ordem de progressão/pré-requisitos em `assets/progression.js` e as missões da Pearl em `assets/quests.js` (ícones em `assets/img/quest/`) e os mobs e equipamentos das rifts em `assets/rifts.js` (imagens em `assets/img/rift/`). Os personagens da party ficam na lista `CHARS` de `assets/app.js` (imagens em `assets/img/char/`). Para adicionar um boss, copie um objeto da lista, altere os campos, adicione a luta em `fights.js` e a fase em `progression.js`, e coloque a imagem em `assets/img/<id>.webp` (itens em `assets/img/items/<id>.webp`). Nomes de bosses, itens e lugares ficam em inglês, como no jogo.

Fonte dos dados e imagens: [Don't Starve Wiki](https://dontstarve.wiki.gg). Imagens e texturas da interface (`assets/img/ui/`) © Klei Entertainment.

Fontes: [Bellefair](https://fonts.google.com/specimen/Bellefair) no texto; `DSTitulo` e `DSNome` são versões modificadas da Stint Ultra Condensed, sob a [SIL Open Font License](assets/fonts/OFL.txt).

## Deploy no GitHub Pages
1. No repositório, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça merge na branch `main`. O workflow `.github/workflows/pages.yml` publica o site automaticamente
   (ou rode-o manualmente na aba **Actions**).

*Don't Starve Together é uma marca da Klei Entertainment. Este projeto não é oficial.*
