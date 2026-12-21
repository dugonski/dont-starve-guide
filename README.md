# Checklist de Bosses – Don't Starve Together

Ferramenta de fã para acompanhar a progressão de bosses em *Don't Starve Together*, no estilo visual do jogo: marque itens, passos de invocação e bosses derrotados enquanto joga.

## Recursos
- **Objetivos** (`#objetivos`): um diário em forma de livro para deixar aberto enquanto joga. Escolha até 3 bosses (pelo seletor ou pelo marcador nos cards e fichas); a página da esquerda mostra o próximo passo de cada um e os itens que faltam coletar, e a da direita traz o checklist completo do objetivo escolhido.
- **Vários mundos**: cada save tem seu próprio progresso (criar, renomear, excluir).
- **Estação atual**: destaca os bosses que aparecem nesta estação.
- **Progressão por fases** (Começo → Endgame) com pré-requisitos: bosses que dependem de outros ficam bloqueados até você derrotá-los.
- **Checklist por boss**: itens, requisitos e passos marcáveis, contador de kills e anotações.
- **Missões da Pearl**: as 17 tarefas de amizade da Crabby Hermit, com as opções de itens para completar cada uma, nível de amizade, recompensas por nível, lista de itens para uma viagem e a Decoração pós-Lunar Rift.
- Progresso salvo no `localStorage` do navegador; **Exportar/Importar** em JSON para backup ou troca de dispositivo.

## Rodar localmente
Abra `index.html` no navegador (não precisa de build).

## Editar os bosses
Os bosses ficam em `assets/bosses.js`, os itens de invocação em `assets/items.js` a ordem de progressão/pré-requisitos em `assets/progression.js` e as missões da Pearl em `assets/quests.js` (ícones em `assets/img/quest/`). Para adicionar um boss, copie um objeto da lista, altere os campos e coloque a imagem em `assets/img/<id>.webp` (itens em `assets/img/items/<id>.webp`). Nomes de bosses, itens e lugares ficam em inglês, como no jogo.

Fonte dos dados e imagens: [Don't Starve Wiki](https://dontstarve.wiki.gg). Imagens © Klei Entertainment.

## Deploy no GitHub Pages
1. No repositório, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça merge na branch `main`. O workflow `.github/workflows/pages.yml` publica o site automaticamente
   (ou rode-o manualmente na aba **Actions**).

*Don't Starve Together é uma marca da Klei Entertainment. Este projeto não é oficial.*
