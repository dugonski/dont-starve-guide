# Guia de Bosses – Don't Starve Together

Site de fã com todos os bosses de *Don't Starve Together* e os requisitos para sumoná-los, no estilo visual do jogo.

## Rodar localmente
Abra `index.html` no navegador (não precisa de build).

## Editar os bosses
Os bosses ficam em `assets/bosses.js` e os itens de invocação em `assets/items.js`. Para adicionar um boss, copie um objeto da lista, altere os campos e coloque a imagem em `assets/img/<id>.webp` (itens em `assets/img/items/<id>.webp`). Nomes de bosses, itens e lugares ficam em inglês, como no jogo.

Fonte dos dados e imagens: [Don't Starve Wiki](https://dontstarve.wiki.gg). Imagens © Klei Entertainment.

## Deploy no GitHub Pages
1. No repositório, vá em **Settings → Pages** e em **Source** escolha **GitHub Actions**.
2. Faça merge na branch `main`. O workflow `.github/workflows/pages.yml` publica o site automaticamente
   (ou rode-o manualmente na aba **Actions**).

*Don't Starve Together é uma marca da Klei Entertainment. Este projeto não é oficial.*
