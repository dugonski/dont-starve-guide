/*
 * Aba Rifts: o que fazer com os componentes de cada rift e quem matar para conseguir.
 *   state  – item de estado (items.js) que diz se a rift já está ativa no mundo
 *   gear   – o que dá para fazer: [id, já vem marcado?]. A receita vem de GEAR (fights.js), ou de cost
 *   mobs   – name, hp, unit (como contar: [um, vários]), drops { id: "2–4" }, where, kill (dicas em ordem)
 *            main { componente: [mín, máx] por unidade } calcula quantos matar para o que falta
 *   bosses – bosses que também dão os componentes: [id, { componente: "1–2" }]
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), dezembro de 2026.
 */
window.RIFTS = [
  {
    id: "shadow", state: "shadowrift", name: "Shadow Rift", place: "Nas Caves",
    gear: [["plinthkit", true], ["shadowreaper", true], ["vcowl", true], ["vrobe", true], ["gloomerang"], ["shadowmaul"], ["umbralla"], ["dreadhelm"], ["dreadarmor"], ["vkit"]],
    cost: { dreadhelm: { dreadstone: 4, horror: 4 }, dreadarmor: { dreadstone: 6, horror: 4 } },
    phases: ["Só 1 Fused Shadeling por vez, volta em 4 minutos.", "Até 3 Fused Shadelings, voltam em 2 minutos.", "Até 5 Fused Shadelings, voltam em 1 minuto. É a melhor hora para juntar Pure Horror."],
    time: "Cada fase dura 4 ou 5 dias. A rift fecha 15 dias depois de abrir e a próxima vem 5 dias depois.",
    mobs: [
      {
        id: "shadeling", name: "Fused Shadeling", hp: "1.250", unit: ["Shadeling", "Shadelings"],
        drops: { horror: "2–4" }, main: { horror: [2, 4] },
        where: "Em volta da Shadow Rift.",
        kill: [
          "Bata e recue. Quando ele some, deixa a cauda no lugar, e ela explode.",
          "Morto, a cauda vira um Dread Mite, que persegue você por 4 segundos e explode. Corra com a Walking Cane.",
          "Se apertar, afaste-se da rift: ele para de seguir."
        ]
      },
      {
        id: "blights", name: "Shriek, Jitters e Rasp", hp: "800, 1.000 e 1.200", unit: ["trio", "trios"], per: "o trio",
        drops: { tatters: "8–11", horror: "4–7", nightmarefuel: "5–8" }, main: { tatters: [8, 11] },
        where: "Aparecem quando você chega perto de um Dreadstone Outcrop.",
        kill: [
          "Atacam um de cada vez, sempre na mesma ordem. Cada um que morre deixa os outros mais rápidos.",
          "Use Walking Cane e Magiluminescence para escapar dos projéteis e do pulo do Rasp.",
          "Deixe o último vivo enquanto minera o Outcrop."
        ]
      },
      {
        id: "rictus", name: "3 Rictus", hp: "800 cada", unit: ["trio", "trios"], per: "o trio",
        drops: { tatters: "9–12", horror: "3–6", nightmarefuel: "6–9" }, main: { tatters: [9, 12] },
        where: "No Dreadstone Outcrop, às vezes no lugar do outro trio.",
        kill: [
          "São invisíveis: só se vê o sorriso. Vem um por vez.",
          "Revele com dano em área: Tooth Trap, Gunpowder, Brightshade Bomb ou o reflexo da Brightshade Armor.",
          "Revelado, ele pula e morde em sequência. Desvie do pulo e bata depois."
        ]
      },
      {
        id: "outcrop", name: "Dreadstone Outcrop", hp: "", unit: ["Outcrop", "Outcrops"], verb: "Minere",
        drops: { dreadstone: "3" }, main: { dreadstone: [3, 3] },
        where: "Na primeira Nightmare Fissure de que você se aproximar com a rift aberta.",
        kill: [
          "Só quebra com Pick/Axe, Brightshade Smasher ou Brightshade Bomb. O Pickaxe comum não serve.",
          "Minere antes de matar o último Ink Blight, porque ele some junto com o trio.",
          "Depois do trio, o próximo Outcrop leva 3 dias."
        ]
      },
      {
        id: "megablight", name: "Mega Blight", hp: "2.000", unit: ["Mega Blight", "Mega Blights"], per: "com 7 segmentos",
        drops: { dreadstone: "7–21", horror: "14–21", nightmarefuel: "14–35" }, main: { dreadstone: [7, 21], horror: [14, 21] },
        where: "No Fumarole Biome, com a rift aberta.",
        kill: [
          "De pé, nada o fere. Quando ele encostar em um Boulderbough, derrube a árvore (5 machadadas) para a pedra cair nele.",
          "Virado, ele fica indefeso por uns 7 segundos. Bata sem parar e repita com outra árvore: o dano não volta.",
          "Ele não ataca, mas encostar tira 75 + 50 planar. Quanto mais segmentos, mais drops (até 20)."
        ]
      },
      {
        id: "ornery", name: "Ornery Chest", hp: "950", unit: ["baú", "baús"],
        drops: { horror: "3–6" }, main: { horror: [3, 6] },
        where: "Nas Ruins: 1 em cada 3 Ornate Chests vira um a cada rift.",
        kill: [
          "Ele se revela quando você abre o baú. Vá de armadura e com pouca coisa na mochila.",
          "O golpe derruba seus itens e ele come o que estiver no chão. Morto, devolve tudo.",
          "Se comer um Shadow Atrium, solta um Possessed Shadow Atrium."
        ]
      },
      {
        id: "resting", name: "Resting Horror", hp: "1", unit: ["Horror", "Horrors"],
        drops: { horror: "1" },
        where: "Dormindo em uma Relic Chair, nas Ruins.",
        kill: [
          "Só aparece com a sanidade baixa. Morre com 1 golpe.",
          "Volta em 2 dias, em outra cadeira."
        ]
      },
      {
        id: "lurking", name: "Lurking Nightmare", hp: "850", unit: ["Nightmare", "Nightmares"],
        drops: { horror: "2–3", nightmarefuel: "1–2" },
        where: "Nas Nightmare Lights e Fissures, durante a Nightmare Phase.",
        kill: [
          "Não compensa procurar: bate 50 + 25 planar e derruba você do Beefalo.",
          "Se vier, espere o ataque, dê 1 golpe e saia de lado dos chifres."
        ]
      }
    ],
    bosses: [["nightmarewerepig", { horror: "4–5" }], ["shroudedqueen", { horror: "5–6" }], ["umbral", { horror: "5–6", dreadstone: "4–6", tatters: "4–6" }]]
  },
  {
    id: "lunar", state: "lunarrift", name: "Lunar Rift", place: "Na superfície",
    gear: [["smithkit", true], ["bsword", true], ["bhelm", true], ["barmor", true], ["bstaff"], ["bbomb"], ["howlitzer"], ["smasher"], ["shoevel"], ["bkit"]],
    phases: ["Só 1 Grazer em volta da rift. Ainda não há o que minerar.", "O chão lunar se espalha e nascem os Ryftstals, até 4 por vez.", "Até 12 Ryftstals. Gestalts saem voando e transformam plantas em Deadly Brightshades. É a única hora de conseguir Brightshade Husk."],
    time: "Cada fase dura 4 ou 5 dias. Ao fechar, os Ryftstals que sobraram somem sem dar nada. A próxima rift abre 5 dias depois.",
    mobs: [
      {
        id: "brightshade", name: "Deadly Brightshade", hp: "1.000", unit: ["Brightshade", "Brightshades"],
        drops: { husk: "2" }, main: { husk: [2, 2] },
        where: "Nasce em Grass Tufts, Saplings, Berry Bushes e plantas de farm, primeiro nas que você plantou.",
        kill: [
          "Plante alguns Grass Tufts longe da base antes da 3ª fase, para elas nascerem ali.",
          "Ela revida quando apanha de perto (100 + 30 planar). Use Blow Darts de longe, ou congele com 6 golpes de Ice Staff e bata.",
          "As vinhas têm 200 de vida e seguem você por baixo da terra."
        ]
      },
      {
        id: "ryftstal", name: "Ryftstal", hp: "", unit: ["Ryftstal", "Ryftstals"], verb: "Minere",
        drops: { brilliance: "1–2" }, main: { brilliance: [1, 2] },
        where: "Em volta da Lunar Rift, a partir da 2ª fase.",
        kill: [
          "O Pickaxe leva 20 golpes e escorrega. Com Pick/Axe ou Brightshade Smasher são 15, sem escorregar.",
          "Com Grazers por perto, 2 Gunpowder quebram a pedra mais rápido."
        ]
      },
      {
        id: "inimical", name: "Inimical Gestalt", hp: "600", unit: ["Gestalt", "Gestalts"],
        drops: { brilliance: "1–2" }, main: { brilliance: [1, 2] },
        where: "Só depois da Celestial Scion: você mesmo invoca.",
        kill: [
          "Com a Enlightened Crown e 5 Celestial Jewels, solte 3 Infused Moon Shards no chão. Dá para ter até 3 de uma vez.",
          "De perto ele avança: espere o preparo e desvie. De longe, atira."
        ]
      },
      {
        id: "grazer", name: "Grazer", hp: "Não morre", drops: {}, foe: true,
        where: "Em volta da Lunar Rift, de 1 a 6.",
        kill: [
          "Não dá nada: só atrapalha quem minera. Ele faz você dormir e morde.",
          "Gunpowder o derruba por 30 segundos. Um Moon Shroom cozido tira o sono."
        ]
      }
    ],
    bosses: [["crystaldeerclops", { brilliance: "1–2" }], ["armoredbearger", { brilliance: "1–2" }], ["possessedvarg", { brilliance: "1–2" }], ["celestialrevenant", { brilliance: "2" }], ["celestialscion", { brilliance: "5–7" }]]
  }
];
