/*
 * Dados dos bosses de Don't Starve Together.
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), revisado em dezembro de 2026.
 *
 * Nomes de bosses, itens, criaturas, estruturas e lugares ficam em inglês,
 * como no jogo (que não tem tradução oficial para PT-BR).
 *
 * Cada boss:
 *   id (também é o nome da imagem em assets/img/<id>.webp),
 *   name, category, icon (ícone de reserva), hp, where, when, summary,
 *   items (ids de window.ITEMS, em assets/items.js), requirements, steps,
 *   respawn, drops, tip
 */
window.CATEGORIES = [
  { id: "all",      label: "Todos" },
  { id: "seasonal", label: "Sazonais" },
  { id: "giant",    label: "Superfície" },
  { id: "caves",    label: "Caves & Ruins" },
  { id: "shadow",   label: "Sombras" },
  { id: "ocean",    label: "Oceano" },
  { id: "lunar",    label: "Lunares" }
];

window.BOSSES = [
  /* ================= SAZONAIS ================= */
  {
    id: "deerclops",
    name: "Deerclops",
    category: "seasonal",
    icon: "winter",
    hp: "4.000",
    where: "Superfície – nasce a cerca de 40 tiles de um jogador",
    when: "Inverno",
    summary: "Gigante de um olho só que surge no inverno para destruir sua base e congelar tudo ao redor.",
    items: [],
    requirements: [
      "Ser Inverno",
      "Ter pelo menos um jogador na superfície",
      "Nenhum item é necessário: ele vem sozinho"
    ],
    steps: [
      "Sobreviva até o Inverno. O primeiro Deerclops costuma aparecer por volta do dia 30.",
      "Ele escolhe um jogador como alvo e prefere quem tem 5 ou mais estruturas por perto (a até 20 tiles).",
      "Os gemidos graves e os passos distantes são o aviso de que ele está chegando.",
      "Leve-o para longe da base antes de lutar."
    ],
    respawn: "Uma vez a cada Inverno (dá para mudar nas configurações do mundo)",
    drops: ["Deerclops Eyeball", "Meat x8", "Sketch da Deerclops Figure"],
    tip: "Se ninguém estiver na superfície, ele espera alguém subir e aparece 60 segundos depois. Se ficar fora da tela, some no começo da Primavera."
  },
  {
    id: "moosegoose",
    name: "Moose/Goose",
    category: "seasonal",
    icon: "spring",
    hp: "6.000",
    where: "Superfície – Moose/Goose Nests",
    when: "Primavera",
    summary: "Mãe furiosa que bota ovos gigantes e protege seus filhotes (Moslings) a qualquer custo.",
    items: [],
    requirements: [
      "Ser Primavera",
      "Encontrar um Moose/Goose Nest (o mundo gera até 9 deles)"
    ],
    steps: [
      "Entre 2 e 4 dias depois do início da Primavera, metade dos ninhos fica ocupada.",
      "Os Moose/Goose Eggs aparecem algumas horas depois de ela chegar.",
      "Chegue perto do ninho para provocar a luta."
    ],
    respawn: "Toda Primavera",
    drops: ["Meat x6", "Drumstick x2", "Down Feather x3–5", "Sketch da figura"],
    tip: "Quando os ovos chocam 5 Moslings, ela vai embora voando. Ela também some quando o Verão começa, mesmo no meio da luta."
  },
  {
    id: "antlion",
    name: "Antlion",
    category: "seasonal",
    icon: "summer",
    hp: "6.000",
    where: "Superfície – Oasis Desert (sempre no mesmo lugar)",
    when: "Verão, sem chuva",
    summary: "Criatura enterrada no Oasis que abre Sinkholes pelo mapa se não for acalmada.",
    items: [],
    requirements: [
      "Ser Verão, sem chuva e com o chão seco",
      "Encontrar o local dela no Oasis Desert (um desenho de Sandy Turf e terra no chão)"
    ],
    steps: [
      "No Verão, o Antlion aparece no seu ponto fixo do Oasis Desert.",
      "Dê itens a ele para acalmá-lo (ele troca por recompensas) ou entregue uma Thermal Stone fria ou quente para começar a luta.",
      "Se você o ignorar, ele abre Sinkholes perto dos jogadores na superfície e derruba Cave-in Boulders nas Caves."
    ],
    respawn: "Todo Verão",
    drops: ["Desert Stone x6–8", "Meat x4", "Rocks x2–4"],
    tip: "Se chover, ou se o Verão acabar enquanto ele estiver só trocando itens, ele vai embora."
  },
  {
    id: "bearger",
    name: "Bearger",
    category: "seasonal",
    icon: "autumn",
    hp: "6.000",
    where: "Superfície – aparece perto de um jogador",
    when: "Outono (a partir do segundo Outono)",
    summary: "Urso gigante e faminto que come tudo pelo caminho, até Beehives e baús com comida.",
    items: [],
    requirements: [
      "O mundo precisa ter mais de 28 dias",
      "Ser Outono"
    ],
    steps: [
      "Com as configurações padrão o mundo começa no Outono, então o primeiro Bearger só vem no segundo Outono.",
      "Ele aparece entre o 4º e o 6º dia desse Outono.",
      "Um minuto antes de ele chegar, todos na superfície ouvem um rosnado de aviso."
    ],
    respawn: "No Outono seguinte, se tiverem passado mais de 26 dias desde que o último morreu",
    drops: ["Thick Fur", "Meat x8", "Sketch da Bearger Figure"],
    tip: "Ele não vai embora sozinho. A Thick Fur serve para fazer o Hibearnation Vest e o Insulated Pack."
  },
  {
    id: "klaus",
    name: "Klaus",
    category: "seasonal",
    icon: "winter",
    hp: "10.000 (27.440 enfurecido)",
    where: "Superfície – Loot Stash, na Deciduous Forest ou no Mosaic",
    when: "Inverno",
    summary: "Ser acorrentado que guarda um saco de tesouros, acompanhado de dois Gem Deer.",
    items: ["deerantler", "lootstash"],
    requirements: [
      "Ser Inverno: o Loot Stash surge 1–3 dias depois do início do Inverno, ou no dia 1 durante o evento Winter's Feast",
      "Uma Deer Antler"
    ],
    steps: [
      "Pegue uma Deer Antler: ela cai dos No-Eyed Deer com chifres quando eles dão chifradas em objetos como árvores.",
      "Encontre o Loot Stash (muda de lugar a cada Inverno).",
      "Use a Deer Antler nele. Ela se quebra, deixa um Bone Shard e o Klaus aparece.",
      "Derrote o Klaus para pegar a Stag Antler, que é a chave certa.",
      "Use a Stag Antler no Loot Stash para abri-lo."
    ],
    respawn: "Todo Inverno (o Loot Stash some 1–3 dias depois do início da Primavera)",
    drops: ["Stag Antler", "Charcoal", "Monster Meat", "Sketch da Klaus Figure", "Loot Stash: 4 Bundled Supplies"],
    tip: "Matar um dos Gem Deer, ou afastá-los mais de 30 unidades do Klaus, deixa ele enfurecido: 2,744x mais vida e dano e 64% de redução de dano."
  },

  /* ================= SUPERFÍCIE ================= */
  {
    id: "dragonfly",
    name: "Dragonfly",
    category: "giant",
    icon: "fire",
    hp: "27.500",
    where: "Superfície – Dragonfly Nest, no Desert (Badlands)",
    when: "O ano todo",
    summary: "Libélula flamejante que vive cercada de Magma de onde saem as Lavae.",
    items: [],
    requirements: [
      "Encontrar a arena da Dragonfly no Desert",
      "Nenhum item é necessário: ela já está lá"
    ],
    steps: [
      "Vá até a arena da Dragonfly.",
      "Chegue perto ou ataque para começar a luta.",
      "Quando a última Lavae de uma leva morre, ela fica enfurecida (dano em dobro) ou sai voando para chamar mais Lavae."
    ],
    respawn: "20 dias (o padrão; dá para mudar nas configurações do mundo)",
    drops: ["Scales", "Gems de todas as cores", "Gold Nugget", "Lavae Egg (até 1)", "Blueprint do Scaled Furnace (raro)", "Meat", "Sketch da Dragonfly Figure"],
    tip: "Matar ou congelar a última Lavae antes que ela morra sozinha deixa a Dragonfly sempre enfurecida."
  },
  {
    id: "beequeen",
    name: "Bee Queen",
    category: "giant",
    icon: "bee",
    hp: "22.500",
    where: "Superfície – Gigantic Beehive",
    when: "O ano todo",
    summary: "A rainha das abelhas, que sai da colmeia gigante acompanhada de Grumble Bees.",
    items: ["hammer"],
    requirements: [
      "Encontrar a Gigantic Beehive (fica em uma mancha de mel)",
      "Um Hammer"
    ],
    steps: [
      "Martele a Gigantic Beehive até ela se romper.",
      "A Bee Queen sai, deixa uma mancha de mel e chama as Grumble Bees.",
      "Ela ataca automaticamente quem chegar perto."
    ],
    respawn: "Se for deixada em paz, ela volta para a colmeia, e dá para martelar de novo na hora",
    drops: ["Royal Jelly x6–7", "Bee Queen Crown", "Honey x3–4", "Honeycomb x1–2", "Stinger", "Blueprint do Bundling Wrap (raro)", "Sketch da Bee Queen Figure"],
    tip: "Ela causa 10 de dano a mais no Walter, que é alérgico a abelhas."
  },
  {
    id: "treeguard",
    name: "Treeguard",
    category: "giant",
    icon: "autumn",
    hp: "2.100 / 3.000 / 3.750 (conforme o tamanho)",
    where: "Superfície – florestas de Evergreens",
    when: "A partir do dia 4",
    summary: "Um Evergreen que ganha vida e ataca quem anda derrubando árvores.",
    items: ["axe"],
    requirements: [
      "Cortar Evergreens, de qualquer tamanho",
      "Ser pelo menos o dia 4"
    ],
    steps: [
      "Cada Evergreen derrubado tem 1,33% de chance de transformar um Evergreen próximo em Treeguard.",
      "Depois do dia 30 podem surgir até 2 de uma vez, e depois do dia 80, até 3.",
      "No set piece Living Forest já existem até 10 Treeguards dormindo desde o dia 1."
    ],
    respawn: "Sempre que você cortar árvores",
    drops: ["Living Log x6", "Monster Meat"],
    tip: "Para acalmá-lo, plante Pine Cones perto dele. Lumpy Evergreens podem gerar o Lumpy Treeguard."
  },
  {
    id: "spiderqueen",
    name: "Spider Queen",
    category: "giant",
    icon: "eye",
    hp: "2.500",
    where: "Superfície – Spider Den nível 3",
    when: "O ano todo",
    summary: "Uma aranha gigante que sai de ninhos superdesenvolvidos e gera aranhas sem parar.",
    items: [],
    requirements: [
      "Um Spider Den nível 3 (o maior) que já esteja \"transbordando\"",
      "Um jogador ou criatura passando por perto"
    ],
    steps: [
      "Deixe um Spider Den crescer até o nível 3.",
      "Quando ele cresce demais, a Spider Queen sai quando alguém chega perto.",
      "Assombrar o ninho como fantasma tem 10% de chance de liberar a Spider Queen."
    ],
    respawn: "O ninho volta ao nível 1 e pode crescer de novo",
    drops: ["Spiderhat", "Monster Meat x4", "Silk x4", "Spider Eggs"],
    tip: "Ela dorme à noite se não estiver em combate. O Webber não é atacado, a não ser que ataque primeiro."
  },
  {
    id: "lordfruitflies",
    name: "Lord of the Fruit Flies",
    category: "giant",
    icon: "farm",
    hp: "1.500",
    where: "Superfície – sua horta (Farm Plots)",
    when: "A partir do dia 35",
    summary: "Mosca gigante que aparece para estragar as plantações e chama até 4 Fruit Flies.",
    items: [],
    requirements: [
      "15 ou mais Farm Plants totalmente crescidas a até 1,5 tile umas das outras",
      "Estar presente quando a 15ª planta chegar ao 4º estágio",
      "O mundo ter mais de 35 dias"
    ],
    steps: [
      "Plante uma horta grande e deixe as plantas crescerem juntas.",
      "Fique por perto quando a 15ª planta amadurecer.",
      "Cada planta que apodrece adianta o timer em meio dia."
    ],
    respawn: "20 dias (não aparece enquanto existir outro no mundo)",
    drops: ["Friendly Fruit Fly Fruit (se ainda não existir uma no mundo)", "Leafy Meat", "Seeds x4–8"],
    tip: "A Friendly Fruit Fly cuida das suas plantas. Ele não persegue você por mais de 7,5 tiles."
  },
  {
    id: "eyeofterror",
    name: "Eye of Terror",
    category: "giant",
    icon: "eye",
    hp: "5.000",
    where: "Superfície – aparece perto de um jogador (onde quer que esteja o Terrarium)",
    when: "À noite",
    summary: "Um olho gigante de outro mundo que investe contra você e chama Suspicious Peepers.",
    items: ["terrarium"],
    requirements: [
      "O Terrarium, que fica em um Conspicuous Chest em uma Forest",
      "Ser noite"
    ],
    steps: [
      "Abra o Conspicuous Chest e pegue o Terrarium.",
      "Coloque o Terrarium no chão e toque nele (ou toque nele já de noite).",
      "No começo da noite, o Eye of Terror desce perto de um jogador."
    ],
    respawn: "O Terrarium fica dormente por 15 dias depois da vitória",
    drops: ["Milky Whites x3–5", "Eye Mask", "Monster Meat x2–4", "Sketch da Eye of Terror Figure"],
    tip: "Se ele não morrer até o amanhecer, foge, mas volta na noite seguinte com a mesma vida. Ele recupera 250 de vida a cada noite em que não for chamado."
  },
  {
    id: "twinsofterror",
    name: "Twins of Terror",
    category: "giant",
    icon: "eye",
    hp: "10.000 cada",
    where: "Superfície – a partir do Terrarium",
    when: "À noite",
    summary: "Versão difícil do Eye of Terror: dois olhos mecânicos, Retinazor e Spazmatism.",
    items: ["terrarium", "nightmarefuel"],
    requirements: [
      "O Terrarium",
      "1 Nightmare Fuel para corromper o Terrarium",
      "Ser noite"
    ],
    steps: [
      "Use 1 Nightmare Fuel no Terrarium. A planta dentro dele murcha.",
      "Ative o Terrarium corrompido.",
      "À noite, Retinazor e Spazmatism aparecem juntos."
    ],
    respawn: "O Terrarium fica dormente por 15 dias depois da vitória",
    drops: ["Yellow Gem (Retinazor) / Green Gem (Spazmatism)", "Gears x3–5", "Frazzled Wires x1–2", "Electrical Doodad x2–3", "Nightmare Fuel x2–4", "Shield of Terror e Sketch (ao derrotar os dois)"],
    tip: "Pular uma noite depois de já ter chamado os Twins também deixa o Terrarium dormente."
  },

  /* ================= CAVES & RUINS ================= */
  {
    id: "toadstool",
    name: "Toadstool",
    category: "caves",
    icon: "mushroom",
    hp: "52.500",
    where: "Caves – um de 3 buracos cercados por 3 lagos",
    when: "O ano todo",
    summary: "Sapo gigante e tóxico que cria cogumelos explosivos e nuvens de esporos.",
    items: ["axe"],
    requirements: [
      "Encontrar o Toadstool Cap: só um dos 3 buracos tem o cogumelo de cada vez",
      "Um Axe"
    ],
    steps: [
      "Ache o buraco com o cogumelo grande e solitário nas Caves.",
      "Corte o Toadstool Cap com o Axe.",
      "O Toadstool sai do buraco. Se você abandonar a luta, ele volta a se enterrar."
    ],
    respawn: "Um novo Toadstool Cap aparece em um buraco aleatório 20 dias depois",
    drops: ["Shroom Skin, mais uma a 70% e a 40% da vida", "Red, Green e Blue Caps", "Meat x3–5", "Frog Legs", "2 Blueprints raros (Funcap e Mushlight/Glowcap)", "Sketch da Toadstool Figure"],
    tip: "Destrua os Sporecaps rápido, porque eles deixam o Toadstool mais forte. Abaixo de 40% de vida, ele pula e causa terremotos."
  },
  {
    id: "miserytoadstool",
    name: "Misery Toadstool",
    category: "caves",
    icon: "mushroom",
    hp: "99.999",
    where: "Caves – Toadstool Cap",
    when: "O ano todo",
    summary: "Versão muito mais forte do Toadstool, com cogumelos pretos de pintas amarelas.",
    items: ["canary", "birdcage", "axe"],
    requirements: [
      "O Toadstool Cap",
      "Um Canary (Volatile)",
      "Um Axe"
    ],
    steps: [
      "Coloque um Canary em um Birdcage nas Caves enquanto o Toadstool estiver vivo. Em 6–12 minutos ele fica envenenado (Volatile).",
      "Solte o Canary (Volatile) no chão perto do Toadstool Cap para ele explodir.",
      "O cogumelo vira o Misery Toadstool Cap. Corte com o Axe em até 8 minutos, senão ele volta ao normal."
    ],
    respawn: "Igual ao Toadstool",
    drops: ["Shroom Skin x2, mais uma a 70%, 40% e 20% da vida", "Blueprints garantidos do Glowcap e do Napsack", "Blueprints de Funcap"],
    tip: "É uma das lutas mais difíceis do jogo. Leve armadura e muita cura."
  },
  {
    id: "ancientguardian",
    name: "Ancient Guardian",
    category: "caves",
    icon: "ruins",
    hp: "10.000 (2ª fase abaixo de 6.000)",
    where: "Ruins – arena no fim do Labyrinth",
    when: "O ano todo",
    summary: "Um minotauro mecânico que protege as Ruins e investe contra os pilares.",
    items: [],
    requirements: [
      "Chegar às Ruins, no fundo das Caves",
      "Atravessar o Labyrinth até a arena com pilares"
    ],
    steps: [
      "Desça às Caves e encontre as Ruins.",
      "Vá até a arena do Labyrinth: o Ancient Guardian já está lá.",
      "Chegue perto (a menos de 6 tiles) para ele atacar."
    ],
    respawn: "Volta quando o Ancient Fuelweaver é derrotado",
    drops: ["Guardian's Horn", "Large Ornate Chest, com a Ancient Key dentro", "Meat x8", "Blueprint do Pillar Scaffold (raro)", "Sketch da Ancient Guardian Figure"],
    tip: "Faça-o bater nos pilares para atordoá-lo. Na 2ª fase ele pula e esmaga o chão: desviar do pulo também o atordoa."
  },
  {
    id: "nightmarewerepig",
    name: "Nightmare Werepig",
    category: "caves",
    icon: "chain",
    hp: "10.000",
    where: "Caves – Muddy Biome",
    when: "Desde o início do mundo",
    summary: "Um porco gigante preso por correntes de sombra entre três pilares, pedindo para ser libertado.",
    items: ["pickaxe", "pickaxe_axe"],
    requirements: [
      "Encontrar o porco acorrentado entre 3 Cracked Pillars no Muddy Biome",
      "Um Pickaxe",
      "Uma ferramenta de mineração forte, como a Pick/Axe"
    ],
    steps: [
      "Com qualquer Pickaxe, retire a camada de Marble de cada pilar.",
      "Com uma ferramenta de mineração forte, faça os 3 pilares expostos vibrarem ao mesmo tempo.",
      "Com os 3 vibrando juntos, ele quebra as correntes e a luta começa."
    ],
    respawn: "Derrote o Scrappy Werepig e espere mais 10 dias",
    drops: ["Pure Horror x4–5", "Nightmare Fuel", "Blueprints do Dreadstone Helm, Dreadstone Armor, Dreadstone Wall e Dreadstone Pillar", "Sketch da Nightmare Werepig Figure"],
    tip: "Faça-o acertar os pilares com o golpe de esmagar: é o único jeito de quebrá-los, e cada um dá 3–4 Dreadstones."
  },
  {
    id: "scrappywerepig",
    name: "Scrappy Werepig",
    category: "caves",
    icon: "junk",
    hp: "10.000",
    where: "Superfície – Junk Yard, na Teetering Junk Pile",
    when: "10 dias depois de derrotar o Nightmare Werepig",
    summary: "Depois de derrotado, o Werepig volta à superfície armado com sucata.",
    items: [],
    requirements: [
      "Ter derrotado o Nightmare Werepig",
      "Esperar 10 dias",
      "Encontrar o Junk Yard (geralmente em uma floresta de Evergreens)"
    ],
    steps: [
      "Derrote o Nightmare Werepig nas Caves e espere 10 dias.",
      "Vasculhe 3 vezes a Teetering Junk Pile.",
      "Ele sai do lixo, e o lixo que voa junto pode machucar quem estiver perto."
    ],
    respawn: "Alterna com o Nightmare Werepig",
    drops: ["Scrap x4", "Horizon Expandinator", "Auto-Mat-O-Chanic", "Scrappy Chapauldron (se ele estava de armadura)", "Sketch da Scrappy Werepig Figure"],
    tip: "Ele tem 20% de redução de dano. Se for teleportado, volta para a Teetering Junk Pile."
  },
  {
    id: "greatdepthsworm",
    name: "Great Depths Worm",
    category: "caves",
    icon: "bone",
    hp: "5.000",
    where: "Caves – no lugar de um Cave Worm Attack",
    when: "A partir do dia 25",
    summary: "Ancestral gigante dos Depths Worms, que engole e digere quem estiver por perto.",
    items: [],
    requirements: [
      "Estar nas Caves durante um Cave Worm Attack",
      "O mundo ter mais de 25 dias"
    ],
    steps: [
      "Depois do dia 25, cada ataque de Depths Worms tem 5% de chance de ser o Great Depths Worm.",
      "A chance sobe 5% a cada ataque normal, até 50%, e volta para 5% quando ele aparece.",
      "Ele substitui o ataque inteiro e vai atrás de um grupo de jogadores."
    ],
    respawn: "Em ataques de Depths Worms futuros",
    drops: ["Monster Meat x3–5", "Glow Berry", "Sketch da Great Depths Worm Figure"],
    tip: "Ele é perigoso de atacar enquanto está se movendo. A digestão causa dano, mas não mata."
  },

  /* ================= SOMBRAS ================= */
  {
    id: "shadowpieces",
    name: "Shadow Pieces",
    category: "shadow",
    icon: "newmoon",
    hp: "Nível 3: 7.500 a 10.000",
    where: "Superfície – Marble Sculptures ou Chess Pieces",
    when: "Lua Nova",
    summary: "Shadow Knight, Shadow Bishop e Shadow Rook: peças de xadrez possuídas pelas sombras, que ficam mais fortes quando uma delas morre.",
    items: ["suspiciousmarble", "sketch", "potterswheel", "pickaxe", "hammer"],
    requirements: [
      "Marble Sculptures consertadas com Suspicious Marble, ou Chess Pieces feitas na Potter's Wheel a partir do Sketch",
      "Lua Nova (as esculturas tremem)",
      "Um Pickaxe (esculturas) ou um Hammer (Chess Pieces)"
    ],
    steps: [
      "Conserte as Marble Sculptures com a Suspicious Marble espalhada por perto.",
      "Na Lua Nova, minere a escultura (ou martele a Chess Piece) que estiver tremendo.",
      "A Shadow Piece correspondente sai. Esculturas e peças a até 15 unidades também quebram e liberam as suas.",
      "Quando uma peça morre, as outras próximas sobem de nível. No nível 3 elas soltam o Shadow Atrium."
    ],
    respawn: "Faça novas Chess Pieces com os Sketches na Potter's Wheel",
    drops: ["Shadow Atrium (nível 3)", "Night Armour e Dark Sword (nível 3)", "Nightmare Fuel", "Sketches e Gears (das esculturas)"],
    tip: "Na Lua Cheia, minerar a escultura gera a versão Clockwork. Chess Pieces feitas de Moon Shard não viram sombras."
  },
  {
    id: "reanimatedskeleton",
    name: "Reanimated Skeleton",
    category: "shadow",
    icon: "bone",
    hp: "4.000",
    where: "Superfície (à noite) ou Caves, onde você montar o esqueleto",
    when: "À noite (versão da superfície)",
    summary: "Um esqueleto antigo trazido de volta pelas sombras. É uma versão mais fraca do Ancient Fuelweaver.",
    items: ["fossil", "shadowatrium"],
    requirements: [
      "8 Fossil Fragments, mineradas nas Caves",
      "1 Shadow Atrium, das Shadow Pieces nível 3"
    ],
    steps: [
      "Junte 8 Fossil Fragments e monte o Odd Skeleton até ficar na forma certa.",
      "Use o Shadow Atrium no esqueleto. Na superfície, isso precisa ser feito à noite.",
      "O esqueleto ganha vida. Quem estiver perto perde 40 de sanidade na hora."
    ],
    respawn: "Monte o Odd Skeleton de novo",
    drops: ["Fossil Fragments x8", "Shadow Atrium (volta para você)", "Nightmare Fuel (versão das Caves)"],
    tip: "A versão da superfície não ataca e morre ao amanhecer. A das Caves luta de verdade."
  },
  {
    id: "fuelweaver",
    name: "Ancient Fuelweaver",
    category: "shadow",
    icon: "atrium",
    hp: "16.000",
    where: "Caves – Atrium, junto ao Ancient Gateway",
    when: "O ano todo",
    summary: "O boss mais icônico das sombras: tece armadilhas, invoca mãos e ossos e drena sua sanidade.",
    items: ["ancientkey", "fossil", "shadowatrium"],
    requirements: [
      "A Ancient Key, que fica no Large Ornate Chest do Ancient Guardian",
      "8 Fossil Fragments",
      "1 Shadow Atrium"
    ],
    steps: [
      "Derrote o Ancient Guardian e pegue a Ancient Key no Large Ornate Chest.",
      "Encontre o Atrium e encaixe a Ancient Key no Ancient Gateway.",
      "Monte o Odd Skeleton com os 8 Fossil Fragments perto do portal.",
      "Use o Shadow Atrium no esqueleto para despertar o Ancient Fuelweaver. Quem estiver perto perde 40 de sanidade."
    ],
    respawn: "O Ancient Gateway recarrega por 20 dias antes de aceitar a chave de novo",
    drops: ["Fossil Fragments x8", "Nightmare Fuel x4–6", "Shadow Thurible", "Bone Helm e Bone Armor", "Rose"],
    tip: "Ao derrotá-lo, as Ruins se regeneram, o Ancient Guardian volta e aparece uma Beckoning Hand. Dar 5 Dreadstones a ela abre a Shadow Rift."
  },
  {
    id: "blightedbatilisk",
    name: "Blighted Hound Batilisk",
    category: "shadow",
    icon: "eye",
    hp: "3.000",
    where: "Caves – Big Bat Cave, no bioma Tall Stalagmite Terrain",
    when: "Depois de começar o Atrium Ritual",
    summary: "Versão corrompida do Hound Batilisk: mais vida, dano planar e um clone quando fica com metade da vida.",
    items: ["possessedatrium", "fossil", "kingsstaff"],
    requirements: [
      "Ter começado o Atrium Ritual (entregar a Keystone à Beckoning Hand)",
      "O Hound Batilisk, que sai da Big Bat Cave ao entardecer e à noite",
      "O Ancient Fuelweaver amigável (do Possessed Shadow Atrium) ou um King's Staff corrompido"
    ],
    steps: [
      "Comece o Atrium Ritual para receber o Possessed Shadow Atrium.",
      "Nas Caves, use o Possessed Shadow Atrium em um Odd Skeleton montado para chamar o Ancient Fuelweaver amigável.",
      "Leve o Fuelweaver (ou use um King's Staff corrompido) até o Hound Batilisk para corrompê-lo."
    ],
    respawn: "A Big Bat Cave cria um novo Hound Batilisk em 10 dias",
    drops: ["Blighted Larynx (item do ritual)", "Sketch da figura"],
    tip: "Abaixo de 50% de vida, ele se divide em dois com a mesma vida."
  },
  {
    id: "blightedrockmaster",
    name: "Blighted Rock Master",
    category: "shadow",
    icon: "ruins",
    hp: "5.000",
    where: "Caves – Rocky Plains, com uma manada de Rock Lobsters",
    when: "Depois de começar o Atrium Ritual",
    summary: "Versão corrompida do Rock Master, o líder das Rock Lobsters.",
    items: ["possessedatrium", "fossil", "kingsstaff"],
    requirements: [
      "Ter começado o Atrium Ritual",
      "Um Rock Master: uma Rock Lobster grande vira Rock Master a cada 10–20 dias",
      "O Ancient Fuelweaver amigável ou um King's Staff corrompido"
    ],
    steps: [
      "Encontre o Rock Master nas Rocky Plains (só existe um por vez).",
      "Traga o Ancient Fuelweaver amigável para perto dele, ou use um King's Staff corrompido.",
      "Ele vira o Blighted Rock Master."
    ],
    respawn: "Um novo Rock Master surge em 10–20 dias",
    drops: ["Blighted Claw (item do ritual)", "Sketch da figura"],
    tip: "As Rock Lobsters próximas ficam agressivas, mas só assistem a luta."
  },
  {
    id: "blightedworm",
    name: "Blighted Great Depths Worm",
    category: "shadow",
    icon: "bone",
    hp: "6.000",
    where: "Caves – em um Cave Worm Attack",
    when: "Depois de começar o Atrium Ritual",
    summary: "Versão corrompida do Great Depths Worm, com mais segmentos, dano planar e fúria quando fica com metade da vida.",
    items: ["possessedatrium", "fossil", "kingsstaff"],
    requirements: [
      "Ter começado o Atrium Ritual (a partir daí os ataques de Depths Worms passam a ser sempre do Great Depths Worm)",
      "O Ancient Fuelweaver amigável ou um King's Staff corrompido"
    ],
    steps: [
      "Espere um Cave Worm Attack: depois do ritual, ele sempre vem como Great Depths Worm.",
      "Corrompa o Great Depths Worm com o Ancient Fuelweaver amigável ou com o King's Staff corrompido.",
      "Ele vira o Blighted Great Depths Worm."
    ],
    respawn: "O Great Depths Worm continua aparecendo até um Blighted ser derrotado",
    drops: ["Blighted Guts (item do ritual)", "Dread Mite", "Pure Horror x2–3", "Nightmare Fuel x1–3", "Sketch da figura"],
    tip: "Quando digere um jogador, ele solta 3 Dread Mites. Com metade da vida, fica 50% mais rápido."
  },
  {
    id: "shroudedqueen",
    name: "Shrouded Queen",
    category: "shadow",
    icon: "newmoon",
    hp: "18.500",
    where: "Caves – arena do ritual, a partir do Ancient Gateway",
    when: "Com a Shadow Rift ativa",
    summary: "Charlie fundida às sombras. É o desfecho da história do Atrium.",
    items: ["dreadstone", "keystone", "ancientkey", "possessedatrium", "larynx", "claw", "guts"],
    requirements: [
      "Ter derrotado o Ancient Fuelweaver e aberto a Shadow Rift (5 Dreadstones para a Beckoning Hand)",
      "A Keystone, que fica no Reliquary da Key Room",
      "A Ancient Key",
      "Os 3 itens do ritual: Blighted Larynx, Blighted Claw e Blighted Guts"
    ],
    steps: [
      "Leve a Keystone ao Ancient Gateway. Uma mão aparece: entregue a Keystone e a Ancient Key.",
      "A Charlie aparece, marca 3 círculos em volta do portal e solta o Possessed Shadow Atrium.",
      "Use o Possessed Shadow Atrium para chamar o Ancient Fuelweaver amigável e corromper os 3 bosses Blighted.",
      "Coloque a Blighted Larynx, a Blighted Claw e as Blighted Guts nos círculos.",
      "Depois de uma cena, todos são levados para a arena e a luta começa."
    ],
    respawn: "Coloque os 3 itens do ritual nos círculos de novo",
    drops: ["Pure Horror x5–6", "Nightmare Fuel x2–3", "Sketch da Shrouded Queen Figure"],
    tip: "Ela não pega fogo, não dorme e não congela. Projéteis que acertam nela viram Swarming Horrors."
  },
  {
    id: "umbral",
    name: "Umbral Abomination",
    category: "shadow",
    icon: "eye",
    hp: "16.000",
    where: "Caves – centro da arena da Shrouded Queen",
    when: "Logo depois da Shrouded Queen",
    summary: "A forma física de Shrouden, a entidade das sombras que estava fundida à Shrouded Queen.",
    items: [],
    requirements: [
      "Derrotar a Shrouded Queen"
    ],
    steps: [
      "Vença a Shrouded Queen.",
      "Pouco depois, a Umbral Abomination aparece no centro da arena.",
      "Derrote-a para encerrar o ritual."
    ],
    respawn: "Junto com a Shrouded Queen",
    drops: ["Pure Horror x5–6", "Dreadstone x4–6", "Dark Tatters x4–6", "Nightmare Fuel x2–3", "Ao sair da arena: King's Staff, Queen's Torch e Queen's Visage", "Sketch da Umbral Abomination Figure"],
    tip: "Ela não congela, não pega fogo e não dorme. Depois da vitória, o Great Depths Worm volta a aparecer sempre até um Blighted ser derrotado."
  },

  /* ================= OCEANO ================= */
  {
    id: "malbatross",
    name: "Malbatross",
    category: "ocean",
    icon: "wave",
    hp: "5.000",
    where: "Oceano – Shoals de Deep Bass",
    when: "O ano todo",
    summary: "Um pássaro marinho enorme que protege os cardumes e mergulha contra os barcos.",
    items: ["boat", "seafishingrod"],
    requirements: [
      "Um Boat",
      "Encontrar um Shoal de Deep Bass (tem ícone no mapa)",
      "Opcional: Sea Fishing Rod"
    ],
    steps: [
      "Navegue até um Shoal de Deep Bass.",
      "Só 25% dos Shoals chamam o Malbatross quando visitados. A cada 3 dias eles são sorteados de novo.",
      "Fisgar um Deep Bass também tem 30% de chance de chamá-lo."
    ],
    respawn: "5 a 15 dias depois de morrer",
    drops: ["Meat x7", "Malbatross Bill", "Malbatross Feather (até 24)", "Blue Gem x2–3", "Yellow Gem (5%)", "Sketch da Malbatross Figure"],
    tip: "Leve Boat Patches para consertar o barco, porque ele adora mergulhar e abrir vazamentos."
  },
  {
    id: "crabking",
    name: "Crab King",
    category: "ocean",
    icon: "crab",
    hp: "12.000",
    where: "Oceano – cercado de Sea Stacks",
    when: "O ano todo",
    summary: "Um caranguejo colossal cuja força depende das Gems que você coloca nele.",
    items: ["boat", "redgem", "pearlspearl", "pinchinwinch"],
    requirements: [
      "Um Boat",
      "9 Gems para encaixar nele (as cores definem os poderes)",
      "Para a história lunar: a Pearl's Pearl, ganha ao completar 10 tarefas da Crabby Hermit (Pearl)"
    ],
    steps: [
      "Ache uma Message in a Bottle para revelar a Hermit Island e complete as tarefas da Pearl até ganhar a Pearl's Pearl.",
      "Encontre o Crab King no mar (o Astral Detector ajuda).",
      "Encaixe 9 Gems nele; a Pearl's Pearl vai no encaixe do centro.",
      "Com a 9ª gema, ele fica agressivo e chama Imposing Claws e Cannon Towers."
    ],
    respawn: "20 dias (dá para mudar nas configurações do mundo)",
    drops: ["Gems encaixadas", "Inactive Celestial Tribute (se a Pearl's Pearl estava encaixada)", "Cracked Pearl (no lugar da Pearl's Pearl)", "Meat x5–6", "Shell Bells", "Crab King Bumper Kit x8", "Blueprint do Strident Trident", "Sketch da Crab King Figure"],
    tip: "A Pearl's Pearl conta como 3 gemas de cada cor. O Inactive Celestial Tribute afunda: puxe com o Pinchin' Winch."
  },
  {
    id: "frostjaw",
    name: "Frostjaw",
    category: "ocean",
    icon: "ice",
    hp: "8.000",
    where: "Rough Ocean – Ice Fishing Hole, no Ice Sheet",
    when: "O ano todo",
    summary: "Um tubarão de gelo que despedaça a ilha de gelo em volta dele enquanto luta.",
    items: ["boat", "seafishingrod"],
    requirements: [
      "Um Boat",
      "Encontrar o Ice Sheet no Rough Ocean",
      "Uma Sea Fishing Rod"
    ],
    steps: [
      "Navegue até o Ice Sheet e ache o Ice Fishing Hole.",
      "Pesque nele com a Sea Fishing Rod.",
      "Ao fisgar o 3º Deep Bass, o Frostjaw aparece.",
      "Quando derrotado ele não morre: fica passivo e passa a trocar itens."
    ],
    respawn: "Só um Frostjaw por Ice Fishing Hole",
    drops: ["Trocas: até 5 Ocean Fishes dão Bootleg Getaway (peixes pesados valem 2)"],
    tip: "Desvie andando para os lados. Se ficar preso entre paredes de gelo, quebre-as com uma Pick/Axe."
  },

  /* ================= LUNARES ================= */
  {
    id: "celestialchampion",
    name: "Celestial Champion",
    category: "lunar",
    icon: "fullmoon",
    hp: "10.000 + 13.000 + 14.000 (3 fases)",
    where: "Lunar Island – Celestial Fissures",
    when: "O ano todo",
    summary: "O avatar da Lua e o boss final da primeira parte da história lunar. Luta em três fases.",
    items: ["iridescentgem", "astraldetector", "altarpieces", "pearlspearl", "inactivetribute", "pinchinwinch", "sanctum", "restrainedstatic", "scrap", "moongleam", "infusedshard", "celestialorb", "doodad"],
    requirements: [
      "Ter derrotado o Crab King com a Pearl's Pearl encaixada",
      "Chegar à Lunar Island de barco, levando as peças dos altares",
      "Montar os 3 altares a até 5 tiles um do outro"
    ],
    steps: [
      "Ative o Ancient Archive com uma Iridescent Gem e libere o Astral Detector na Fountain of Knowledge azul.",
      "Com o Astral Detector, ache as 2 partes do Celestial Sanctum. Na Lunar Island, mine as Inviting Formations para pegar as 3 Celestial Altar Pieces.",
      "Derrote o Crab King com a Pearl's Pearl e puxe o Inactive Celestial Tribute do mar com o Pinchin' Winch.",
      "Na Lunar Island, monte os 3 altares em Celestial Fissures próximas. Aparece a Mysterious Energy e começa a Moonstorm.",
      "Entre na Moonstorm: o Wagstaff dá o blueprint do Lunar Siphonator. Ajude-o para ganhar a Restrained Static e junte Moongleams e Infused Moon Shards.",
      "Construa o Lunar Siphonator sobre a Mysterious Energy e complete as 3 etapas: o Celestial Champion aparece."
    ],
    respawn: "Pode ser chamado de novo com o Lunar Siphonator",
    drops: ["Enlightened Shard", "Moon Shard x13–26", "Moon Rock x8–14", "Infused Moon Shard x6–12", "Sketch da Celestial Champion Figure"],
    tip: "Entregar o Enlightened Shard ao Grainy Transmission abre as Lunar Rifts e muda o mundo para sempre."
  },
  {
    id: "crystaldeerclops",
    name: "Crystal Deerclops",
    category: "lunar",
    icon: "crystal",
    hp: "6.000",
    where: "Superfície – na carcaça de um Deerclops",
    when: "Com uma Lunar Rift ativa (no Inverno)",
    summary: "A carcaça de um Deerclops possuída por um Incursive Gestalt e coberta de cristais.",
    items: [],
    requirements: [
      "Uma Lunar Rift ativa no mundo. A primeira abre 5 dias depois de entregar o Enlightened Shard",
      "Derrotar um Deerclops"
    ],
    steps: [
      "Com uma Lunar Rift aberta, derrote um Deerclops.",
      "Um Incursive Gestalt possui a carcaça.",
      "O Deerclops volta como Crystal Deerclops."
    ],
    respawn: "A cada Deerclops morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Rot x3–4", "Ice x1–2", "Sketch da Crystal Deerclops Figure"],
    tip: "Queimar a carcaça com uma Torch antes da possessão impede a luta. Ele é um dos 3 mutantes da missão do Wagstaff."
  },
  {
    id: "armoredbearger",
    name: "Armored Bearger",
    category: "lunar",
    icon: "crystal",
    hp: "8.000",
    where: "Superfície – na carcaça de um Bearger",
    when: "Com uma Lunar Rift ativa (no Outono)",
    summary: "A carcaça de um Bearger reanimada por um Incursive Gestalt e blindada de cristal.",
    items: [],
    requirements: [
      "Uma Lunar Rift ativa no mundo. A primeira abre 5 dias depois de entregar o Enlightened Shard",
      "Derrotar um Bearger"
    ],
    steps: [
      "Com uma Lunar Rift aberta, derrote um Bearger.",
      "Um Incursive Gestalt possui a carcaça.",
      "Ele volta como Armored Bearger."
    ],
    respawn: "A cada Bearger morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Rot x3–4", "Sketch da Armored Bearger Figure"],
    tip: "Queime a carcaça com uma Torch ou um Fire Staff se não quiser lutar."
  },
  {
    id: "possessedvarg",
    name: "Possessed Varg",
    category: "lunar",
    icon: "crystal",
    hp: "3.000",
    where: "Superfície – na carcaça de um Varg",
    when: "Com uma Lunar Rift ativa",
    summary: "A carcaça de um Varg (ou Gingerbread Varg) reanimada por um Incursive Gestalt, cuspindo chamas frias.",
    items: [],
    requirements: [
      "Uma Lunar Rift ativa no mundo. A primeira abre 5 dias depois de entregar o Enlightened Shard",
      "Derrotar um Varg"
    ],
    steps: [
      "Depois de abrir as Rifts, siga os Suspicious Dirt Piles com dentes e marcas de garra.",
      "Eles levam a um Varg e seus Hounds comendo um Koalefant.",
      "Derrote o Varg com uma Lunar Rift ativa: o Gestalt possui a carcaça e ele volta como Possessed Varg."
    ],
    respawn: "A cada Varg morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Moon Shard x3–6", "Rot x2–3", "Sketch da Possessed Varg Figure"],
    tip: "Derrotar os 3 mutantes (Crystal Deerclops, Armored Bearger e Possessed Varg) completa a missão do Grainy Transmission e dá a Spark Ark."
  },
  {
    id: "celestialrevenant",
    name: "Celestial Revenant",
    category: "lunar",
    icon: "fullmoon",
    hp: "8.000",
    where: "Oceano – Hermit Island transformada pelo Wagstaff",
    when: "Durante a missão do Wagstaff (Hostile Takeover)",
    summary: "O Celestial Champion de volta, cheio de energia lunar, com proteção planar e regeneração.",
    items: ["extrapolator", "phasmo"],
    requirements: [
      "Ter derrotado os 3 mutantes lunares",
      "Ter tirado a Crabby Hermit da ilha e transformado a Hermit Island em octógono com Substrate Extrapolators",
      "6 Phasmo-Encapsulators com Gestalts presos"
    ],
    steps: [
      "Depois dos 3 mutantes, o Notional Fabricator aparece na Hermit Island. Dê à Crabby Hermit o Map of Totally Uninhabited Island para ela se mudar.",
      "Preencha a ilha com Substrate Extrapolators até surgir o Undisclosed Construct.",
      "Capture Gestalts com Phasmo-Encapsulators e entregue-os.",
      "Ao colocar o 6º Phasmo-Encapsulator, o Celestial Revenant aparece."
    ],
    respawn: "Depois do Celestial Scion: monte o W.A.R.B.O.T. e coloque 6 Phasmo-Encapsulators em volta",
    drops: ["Pure Brilliance x2", "Moon Rock x3–5", "Moon Shard x2–5", "Infused Moon Shard x2–5"],
    tip: "Os ataques são os mesmos da fase 1 do Celestial Champion, mas ele causa 30 de dano planar e regenera vida."
  },
  {
    id: "warbot",
    name: "Enlightened W.A.R.B.O.T.",
    category: "lunar",
    icon: "junk",
    hp: "22.500",
    where: "Oceano – centro da Hermit Island transformada",
    when: "Depois do Celestial Revenant",
    summary: "O robô gigante do Wagstaff, energizado pelo Celestial Revenant e acompanhado de Terramites e Warblers.",
    items: ["phasmo", "warbotkit", "warbotparts"],
    requirements: [
      "Derrotar o Celestial Revenant e capturá-lo em um Phasmo-Encapsulator",
      "O Undisclosed Construct no centro da ilha (ou, nas próximas vezes, o W.A.R.B.O.T. Base Kit e 3 W.A.R.B.O.T. Parts)"
    ],
    steps: [
      "Derrote o Celestial Revenant e capture-o.",
      "Entregue o Encapsulated Celestial Revenant ao Grainy Transmission: o Undisclosed Construct vira o W.A.R.B.O.T.",
      "Coloque o Revenant dentro do W.A.R.B.O.T. para revelar o Fulcronial Selector.",
      "Ative o Fulcronial Selector para começar a luta."
    ],
    respawn: "Depois do Celestial Scion: faça o W.A.R.B.O.T. Base Kit e as 3 W.A.R.B.O.T. Parts no Notional Fabricator",
    drops: ["Gears (0–1)", "Electrical Doodad (0–1)", "Scrap x1–2", "Sketch da W.A.R.B.O.T. Figure"],
    tip: "Abaixo de 17.000 de vida, ele dispara mísseis que perseguem fontes de calor. Afaste fogueiras e Thermal Stones quentes."
  },
  {
    id: "celestialscion",
    name: "Celestial Scion",
    category: "lunar",
    icon: "fullmoon",
    hp: "16.000",
    where: "Oceano – Hermit Island transformada",
    when: "Logo depois do Enlightened W.A.R.B.O.T.",
    summary: "O último boss da história lunar. Na primeira vitória, o Wagstaff é levado junto com ele.",
    items: [],
    requirements: [
      "Derrotar o Enlightened W.A.R.B.O.T."
    ],
    steps: [
      "Destrua o Enlightened W.A.R.B.O.T.",
      "O Celestial Scion surge dele e a luta continua.",
      "Na ilha, enquanto ele existir, sua Sanity vira Enlightenment."
    ],
    respawn: "Refaça a sequência: W.A.R.B.O.T., Celestial Revenant e Celestial Scion",
    drops: ["Celestial Jewel x5", "Pure Brilliance x5–7", "Frazzled Wires x2–3", "Gears x1–2", "Glove e Clipboard do Wagstaff (só na 1ª vez)", "Sketch da Celestial Scion Figure"],
    tip: "Na primeira vitória, o Wagstaff vai embora para sempre, o que muda o mundo de vez. Não dá para teleportá-lo com o Telelocator Staff."
  }
];
