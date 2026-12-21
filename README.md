# Checklist de Bosses – Don't Starve Together

Ferramenta de fã para acompanhar a progressão de bosses em *Don't Starve Together*, no estilo visual do jogo: marque itens, passos de invocação e bosses derrotados enquanto joga.

## Recursos
- **Objetivos** (`#objetivos`): um diário em forma de livro para deixar aberto enquanto joga. Escolha até 3 bosses (pelo seletor ou pelo marcador nos cards e fichas); a página da esquerda mostra o próximo passo de cada um e os itens que faltam coletar, e a da direita traz o checklist completo do objetivo escolhido.
- **Vários mundos**: cada save tem seu próprio progresso (criar, renomear, excluir).
- **Calendário do mundo**: digite o dia do relógio do jogo (ou use −1/+1) e o painel calcula a estação, quantos dias faltam para a próxima e lista os próximos eventos com os dias restantes: começo das estações, Loot Stash do Klaus, Deerclops, Moose/Goose, Antlion, Bearger, Lua Cheia, Lua Nova e o próximo ataque de Hounds (marque o dia do último ataque). Em **Ajustar** dá para mudar a estação inicial e a duração de cada estação, ou corrigir a estação atual. Sem dia, a estação continua sendo escolhida à mão. A estação atual destaca os bosses que aparecem nela.
- **Progressão por fases** (Começo → Endgame) com pré-requisitos: bosses que dependem de outros ficam bloqueados até você derrotá-los.
- **Filtro por missão** na Progressão: Todos, Missão Lunar, Missão das Sombras, Gigantes e Outros. As missões Lunar e das Sombras ganham paleta própria e enfeites com os itens característicos (grupos definidos em `src/data/progression.js`).
- **Checklist por boss**: itens, requisitos e passos marcáveis, contador de kills e anotações.
- **Missões da Pearl**: as 17 tarefas de amizade da Crabby Hermit, com as opções de itens para completar cada uma, nível de amizade, recompensas por nível, lista de itens para uma viagem e a Decoração pós-Lunar Rift.
- Progresso salvo no `localStorage` do navegador; **Exportar/Importar** em JSON para backup ou troca de dispositivo.

## Rodar localmente
O site é feito em **React** com **Vite**. Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev      # servidor local com recarga automática
npm run build    # gera a versão final em dist/
npm run preview  # testa a versão de dist/
```

## Estrutura
- `src/App.jsx`: estado do progresso, abas, filtros e busca.
- `src/components/`: `Panel` (mundo, calendário e coleção), `Calendar` (dia, estação e próximos eventos), `BossGrid` (cards), `BossSheet` (ficha do boss), `Quests` (missões da Pearl), `Goals` (diário de objetivos) e `common` (barra animada, retratos, ícones).
- `src/lib.js`: regras de progresso, armazenamento no `localStorage` e exportar/importar.
- `src/calendar.js`: cálculo da estação pelo dia e dos próximos eventos (dados em `src/data/calendar.js`).
- `src/data/`: dados dos bosses, itens, progressão e missões.
- `public/img/`: imagens (bosses, `items/` e `quest/`).

## Editar os bosses
Os bosses ficam em `src/data/bosses.js`, os itens de invocação em `src/data/items.js`, a ordem de progressão/pré-requisitos em `src/data/progression.js` e as missões da Pearl em `src/data/quests.js` (ícones em `public/img/quest/`). Para adicionar um boss, copie um objeto da lista, altere os campos e coloque a imagem em `public/img/<id>.webp` (itens em `public/img/items/<id>.webp`). Nomes de bosses, itens e lugares ficam em inglês, como no jogo.

Fonte dos dados e imagens: [Don't Starve Wiki](https://dontstarve.wiki.gg). Imagens © Klei Entertainment.

## Deploy no GitHub Pages
1. No repositório, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça merge na branch `main`. O workflow `.github/workflows/pages.yml` instala as dependências, roda `npm run build` e publica a pasta `dist/` automaticamente
   (ou rode-o manualmente na aba **Actions**).

*Don't Starve Together é uma marca da Klei Entertainment. Este projeto não é oficial.*
