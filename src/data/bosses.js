/*
 * Dados dos bosses de Don't Starve Together.
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), revisado em dezembro de 2026.
 *
 * Nomes de bosses, itens, criaturas, estruturas e lugares ficam em inglês,
 * como no jogo (que não tem tradução oficial para PT-BR).
 *
 * Cada boss:
 *   id (também é o nome da imagem em public/img/<id>.webp),
 *   name, category, icon (ícone de reserva), hp, where, when, summary,
 *   items (ids de ITEMS, em src/data/items.js), requirements, steps,
 *   respawn, drops, tip,
 *   fight (bloco "Na luta" da ficha): attacks [{ name, dmg, dodge }],
 *   weak (fraquezas e jeitos de controlar), immune (imunidades), gear (o que levar)
 */
export const CATEGORIES = [
  { id: "all",      label: "Todos" },
  { id: "seasonal", label: "Sazonais" },
  { id: "giant",    label: "Superfície" },
  { id: "caves",    label: "Caves & Ruins" },
  { id: "shadow",   label: "Sombras" },
  { id: "ocean",    label: "Oceano" },
  { id: "lunar",    label: "Lunares" }
];

export const BOSSES = [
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
    tip: "Se ninguém estiver na superfície, ele espera alguém subir e aparece 60 segundos depois. Se ficar fora da tela, some no começo da Primavera.",
    fight: {
      attacks: [
        { name: "Patada em cone", dmg: "75 + frio", dodge: "Bata 2–3 vezes e recue antes do próximo golpe; o golpe pega em cone à frente dele." },
        { name: "Congelamento", dmg: "", dodge: "Cada golpe esfria você: 2 golpes seguidos costumam congelar. Não leve dois em sequência." },
        { name: "Laser (Winter's Feast)", dmg: "75", dodge: "Só no Winter's Feast: alcance longo e destrói estruturas, lute longe da base." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts ou Pan Flute", "Gunpowder perto dele dormindo causa muito dano"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Ham Bat, Tentacle Spike ou Dark Sword", "Walking Cane para recuar a tempo", "Comida de cura (Jerky, etc.)"]
    }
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
    tip: "Quando os ovos chocam 5 Moslings, ela vai embora voando. Ela também some quando o Verão começa, mesmo no meio da luta.",
    fight: {
      attacks: [
        { name: "Bicada", dmg: "75", dodge: "Bata 3 vezes e recue antes do próximo golpe (a cada ~3 s); só acerta o alvo dela." },
        { name: "Grasnado", dmg: "", dodge: "Vem após 2–3 bicadas e faz você soltar a arma: pegue de volta logo (Wurt não solta)." },
        { name: "Moslings", dmg: "25", dodge: "Se a mãe morrer, giram em redemoinho com raios: desvie mudando de direção e bata quando ficarem tontos." }
      ],
      weak: ["Dorme com 1 Sleep Dart", "Congela com 4 disparos do Ice Staff", "Houndius Shootius num barco a mata sem risco", "Frog Rain: os Frogs atacam os Moslings"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Lightning Rod perto da luta", "Eyebrella ou Rain Hat contra raios dos Moslings", "Sleep Darts para controlar"]
    }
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
      "Dê itens a ele para acalmá-lo (ele troca por recompensas) ou ataque para começar a luta.",
      "Se você o ignorar, ele abre Sinkholes perto dos jogadores na superfície e derruba Cave-in Boulders nas Caves."
    ],
    respawn: "Todo Verão",
    drops: ["Desert Stone x6–8", "Meat x4", "Rocks x2–4"],
    tip: "Se chover, ou se o Verão acabar enquanto ele estiver só trocando itens, ele vai embora.",
    fight: {
      attacks: [
        { name: "Sand Spikes", dmg: "50/75/100", dodge: "Espinhos brotam perto de você: continue andando e saia da área; duram ~6–10 s." },
        { name: "Sand Castles", dmg: "", dodge: "Muralhas surgem em volta dela; somem em ~15 s ou quebre (250 de vida) para passar." },
        { name: "Cura", dmg: "", dodge: "Se ficar sem levar dano, recupera 200 de vida por vez: não pare de bater." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Queimar Sand Spikes/Castles vira vidro (Glass)"],
      immune: ["Regenera vida se ficar sem levar dano"],
      gear: ["Thermal Stone gelada ou quente para provocá-la", "Log Suit + Football Helmet", "Ice Staff ou Sleep Darts", "Comida de cura"]
    }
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
    tip: "Ele não vai embora sozinho. A Thick Fur serve para fazer o Hibearnation Vest e o Insulated Pack.",
    fight: {
      attacks: [
        { name: "Patada", dmg: "87,5", dodge: "Bata 3 vezes e recue; quem leva o golpe solta a arma (menos Wurt), pegue de volta." },
        { name: "Ground Pound", dmg: "87,5", dodge: "Abre a luta e vem a cada 3 patadas; afaste-se, destrói estruturas e árvores em volta." },
        { name: "Corrida", dmg: "87,5", dodge: "Se você fugir no meio do ataque, ele corre atrás e termina com Ground Pound." },
        { name: "Bocejo", dmg: "", dodge: "Faz criaturas em volta dormirem 10 s (alcance 24); lute longe de outros mobs." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts ou Pan Flute", "Fogo faz ele entrar em pânico em vez de atacar"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Ham Bat, Tentacle Spike ou Dark Sword", "Ice Staff ou Sleep Darts", "Lute longe da base e de baús com comida"]
    }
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
    tip: "Matar um dos Gem Deer, ou afastá-los mais de 30 unidades do Klaus, deixa ele enfurecido: 2,744x mais vida e dano e 64% de redução de dano.",
    fight: {
      attacks: [
        { name: "Patada", dmg: "37,5 (102,8 enfurecido)", dodge: "Bata 3 vezes e recue (4 com Walking Cane); ele ataca duas vezes, cuidado com o tempo." },
        { name: "Magia dos Gem Deer", dmg: "queima / congela", dodge: "O chão em volta de você brilha: saia da área na hora (vermelho queima, azul congela)." },
        { name: "Chama Krampus", dmg: "", dodge: "Abaixo de 5.000 de vida chama 2–6 Krampus: mate-os ou afaste-se deles." },
        { name: "Investida (fase 2)", dmg: "", dodge: "Na 2ª fase ele dá bote; ficar colado quando ele começa o ataque ajuda a evitar." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Red Gem Deer congela com 1 disparo do Ice Staff"],
      immune: ["Enfurecido: 64% menos dano e 2,744x vida/dano", "Fora de combate regenera 25 de vida/s"],
      gear: ["Log Suit + Football Helmet", "Walking Cane para o kiting", "NÃO mate os Gem Deer nem afaste-os 30+ unidades", "Não use Telelocator Staff nele"]
    }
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
    tip: "Matar ou congelar a última Lavae antes que ela morra sozinha deixa a Dragonfly sempre enfurecida.",
    fight: {
      attacks: [
        { name: "Patada", dmg: "75 (150 enfurecida)", dodge: "Bata ~6 vezes e saia do alcance quando ela for dar a patada." },
        { name: "Anel de fogo", dmg: "37,5 x3 (dobra enfurecida)", dodge: "Ela bate no chão 3 vezes criando anéis de fogo: afaste-se até ela parar." },
        { name: "Aura de fogo", dmg: "", dodge: "Enfurecida (~1 min) queima tudo perto: recue ou apague com sono, gelo ou água." },
        { name: "Lavae", dmg: "50 fogo", dodge: "Saem do Magma aos 80/50/20% de vida: congele com 3 disparos do Ice Staff." }
      ],
      weak: ["1.250+ de dano em 5 s a atordoa por 10 s", "Dorme com 4 Sleep Darts ou Pan Flute", "Wetness 90 (5 Water Balloons) apaga a fúria", "Congela com 8 disparos (12 enfurecida)"],
      immune: ["Imune a dano de fogo"],
      gear: ["Log Suit + Football Helmet (leve reservas)", "Tentacle Spike ou melhor", "Thermal Stone gelada contra superaquecer", "Walking Cane para o kiting"]
    }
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
    tip: "Ela causa 10 de dano a mais no Walter, que é alérgico a abelhas.",
    fight: {
      attacks: [
        { name: "Ferroada", dmg: "60", dodge: "Ataca a cada ~2 s, difícil de kitar: tanque com armadura e se cure entre golpes." },
        { name: "Grumble Bees", dmg: "15", dodge: "Ela chama 3–9 abelhas; mate-as primeiro ou mantenha 1 viva para atrasar novas." },
        { name: "Grito", dmg: "", dodge: "Abaixo de 50% grita e acelera as abelhas; abaixo de 25% grita quase sem parar: foque nelas." },
        { name: "Trilha de mel", dmg: "", dodge: "O mel no chão deixa você lento: lute fora das manchas." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Grumble Bees congelam com 2 disparos do Ice Staff"],
      immune: [],
      gear: ["Beekeeper Hat reduz o dano das ferroadas", "Armadura forte + muita cura", "Ice Staff para congelar as abelhas", "Walter leva +10 de dano: evite"]
    }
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
    tip: "Para acalmá-lo, plante Pine Cones perto dele. Lumpy Evergreens podem gerar o Lumpy Treeguard.",
    fight: {
      attacks: [
        { name: "Pancada de galho", dmg: "35/50/62 (por tamanho)", dodge: "É lento: desvie do golpe, bata 3–4 vezes e recue de novo (ataque a cada ~3 s)." }
      ],
      weak: ["Plante Pine Cones perto: até 33% de chance de acalmar", "Dorme com 3 Sleep Darts ou Pan Flute", "Congela com 4 disparos do Ice Staff", "Leve-o até Pigs ou Tentacles para ajudar"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Arma forte (Ham Bat, Tentacle Spike)", "Evite fogo: queima devagar e vira cinzas os Living Logs"]
    }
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
    tip: "Ela dorme à noite se não estiver em combate. O Webber não é atacado, a não ser que ataque primeiro.",
    fight: {
      attacks: [
        { name: "Mordida", dmg: "80", dodge: "Ela é lenta mas ataca rápido: bata nas pausas entre os golpes e recue (a cada ~3 s)." },
        { name: "Chama aranhas", dmg: "", dodge: "Gera Spiders, Spider Warriors e Nurse Spiders a cada ~10 s: mate as novas antes dela." }
      ],
      weak: ["Congela com 3 disparos do Ice Staff", "Dorme com 4 Sleep Darts ou Pan Flute", "~25 Blow Darts a matam de longe", "Bater nas aranhas não a deixa agressiva"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Blow Darts ou Pan Flute", "Taffy ou outro item de sanidade (aura -400)", "Pig Village para ajudar na luta"]
    }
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
    tip: "A Friendly Fruit Fly cuida das suas plantas. Ele não persegue você por mais de 7,5 tiles.",
    fight: {
      attacks: [
        { name: "Ataque corpo a corpo", dmg: "25", dodge: "Golpe fraco a cada ~2 s; ele tenta manter distância, então persiga e bata." },
        { name: "Chama Fruit Flies", dmg: "5", dodge: "Até 4 Fruit Flies; só atacam se você matar o Lord ou mexer em ervas/plantas." }
      ],
      weak: ["Congela com 2 disparos do Ice Staff", "Dorme com 3 Sleep Darts", "Não se afasta mais de 7,5 tiles de onde surgiu"],
      immune: [],
      gear: ["Qualquer arma (Spear ou Ham Bat)", "Armadura leve basta (Log Suit)", "Lute perto da horta: ele não foge para longe"]
    }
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
    tip: "Se ele não morrer até o amanhecer, foge, mas volta na noite seguinte com a mesma vida. Ele recupera 250 de vida a cada noite em que não for chamado.",
    fight: {
      attacks: [
        { name: "Investida", dmg: "62,5", dodge: "Saia para o lado quando ele mirar; bata quando ele cair no chão depois." },
        { name: "Egg of Terror", dmg: "", dodge: "Quebre o ovo antes de chocar; o dano no ovo passa para o Suspicious Peeper." },
        { name: "Investidas em série", dmg: "62,5 cada", dodge: "Fase 2 (abaixo de 3.250): 3–5 investidas seguidas; continue andando de lado." },
        { name: "Pancada no chão", dmg: "", dodge: "Fase 2: não fique colado; o buraco deixa você lento por 20 s." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Afaste-o dos ovos para os Peepers chocarem longe"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Ham Bat ou Dark Sword", "Walking Cane para desviar", "Luz para a noite (Miner Hat ou Lantern)"]
    }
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
    tip: "Pular uma noite depois de já ter chamado os Twins também deixa o Terrarium dormente.",
    fight: {
      attacks: [
        { name: "Investida", dmg: "125", dodge: "Cada um dá 125; saia para o lado e bata quando eles pararem no chão." },
        { name: "Retinazor: ovos", dmg: "", dodge: "Prefere soltar Egg of Terror; quebre os ovos antes de chocarem." },
        { name: "Spazmatism: investidas", dmg: "125", dodge: "Investidas mais rápidas e curtas; ande de lado sem parar." },
        { name: "Fase 2 + pancada", dmg: "", dodge: "Após 7.000 de dano somado: mais investidas e buracos que deixam lento." }
      ],
      weak: ["Congelam com 4 disparos do Ice Staff (cada)", "Dormem com 8 Sleep Darts (cada)"],
      immune: [],
      gear: ["Log Suit + Football Helmet (ou melhor)", "Ham Bat, Dark Sword ou arma forte", "Walking Cane para desviar", "Muita cura e luz para a noite"]
    }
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
    tip: "Destrua os Sporecaps rápido, porque eles deixam o Toadstool mais forte. Abaixo de 40% de vida, ele pula e causa terremotos.",
    fight: {
      attacks: [
        { name: "Golpe", dmg: "100–250", dodge: "Alcance longo (7). O dano sobe com Sporecaps: corte-os para ele ficar lento." },
        { name: "Spore Bomb", dmg: "", dodge: "Gruda em quem está perto e explode em 3,5 s; afaste-se dos outros." },
        { name: "Spore Cloud", dmg: "", dodge: "Nuvem fica 1 min, machuca e estraga comida: saia dela logo." },
        { name: "Boomshrooms", dmg: "", dodge: "Grupos de 4+ que explodem em segundos: saia de perto deles." },
        { name: "Pulo + terremoto", dmg: "", dodge: "Abaixo de 40% ele pula 2 vezes; afaste-se e cuidado com pedras caindo." }
      ],
      weak: ["Congela com 4 Ice Staff (+1 a cada vez, até 6)", "Dorme com 4 Sleep Darts", "Cortar Sporecaps baixa dano, velocidade e defesa"],
      immune: ["Até 80% de redução de dano com 8+ Sporecaps", "Sporecaps curam o Toadstool"],
      gear: ["Axe ou Luxury Axe para cortar Sporecaps", "Armadura forte + muita cura", "Evite Ham Bat: os esporos estragam a arma", "Deixe comida longe: esporos estragam perecíveis"]
    }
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
    tip: "É uma das lutas mais difíceis do jogo. Leve armadura e muita cura.",
    fight: {
      attacks: [
        { name: "Golpe", dmg: "150–300", dodge: "Alcance longo (7). Corte Sporecaps sempre: com 8+ ele fica rápido e forte." },
        { name: "Spore Bomb", dmg: "", dodge: "Gruda em quem está perto e explode em 3,5 s; afaste-se dos outros." },
        { name: "Spore Cloud", dmg: "", dodge: "Nuvem fica 1 min, machuca e estraga comida: saia dela logo." },
        { name: "Boomshrooms", dmg: "", dodge: "Grupos de 4+ que explodem em segundos: saia de perto deles." },
        { name: "Pulo + terremoto", dmg: "", dodge: "Abaixo de 40% ele pula 2 vezes; afaste-se e cuidado com pedras caindo." }
      ],
      weak: ["Congela com 4 Ice Staff (+1 a cada vez, até 6)", "Dorme com 4 Sleep Darts", "Cortar Sporecaps baixa dano, velocidade e defesa"],
      immune: ["Até 80% de redução de dano com 8+ Sporecaps", "Sporecaps curam o Toadstool"],
      gear: ["Axe ou Luxury Axe para cortar Sporecaps", "Melhor armadura que tiver + muita cura", "Evite Ham Bat: os esporos estragam a arma", "Vá em grupo se puder"]
    }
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
    tip: "Faça-o bater nos pilares para atordoá-lo. Na 2ª fase ele pula e esmaga o chão: desviar do pulo também o atordoa.",
    fight: {
      attacks: [
        { name: "Investida", dmg: "100", dodge: "Fique na frente de um pilar e saia na hora: bater nele o atordoa 1,5–6 s." },
        { name: "Uppercut", dmg: "100", dodge: "De perto ele golpeia quase sem aviso; bata só quando estiver atordoado." },
        { name: "Pulo esmagador", dmg: "", dodge: "Fase 2 (abaixo de 6.000): corra para o lado; se errar, fica atordoado 3,6 s." },
        { name: "Shadow Tentacles", dmg: "60", dodge: "Fase 2: surgem quando você bate nele; afaste-se, somem em 30 s." }
      ],
      weak: ["Congela com 2 disparos do Ice Staff", "Dorme com 3 Sleep Darts", "Atordoa ao bater em pilar ou Blocky Ruins"],
      immune: ["Shadow Tentacles são invulneráveis"],
      gear: ["2–4 Log Suit + 2–3 Football Helmet", "Ham Bat ou Thulecite Club", "Luz própria (Miner Hat/Lantern): fogueiras quebram", "Cura para depois dos terremotos"]
    }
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
    tip: "Faça-o acertar os pilares com o golpe de esmagar: é o único jeito de quebrá-los, e cada um dá 3–4 Dreadstones.",
    fight: {
      attacks: [
        { name: "Parasitic Shadelings", dmg: "", dodge: "Fase 0: ele é invulnerável; fique com Sanity baixa e mate os Shadelings." },
        { name: "Bote (lunge)", dmg: "75 + derruba", dodge: "Logo antes do pulo, corra na diagonal na direção dele." },
        { name: "Pancada no chão", dmg: "112,5", dodge: "Fase 2 (50%): atraia a pancada perto dos Cracked Pillars para quebrá-los." },
        { name: "Bote + pancada", dmg: "75 / 112,5", dodge: "Fase 3 (30%): após um bote que acerta vem pancada; desvie como na fase 1." }
      ],
      weak: ["Errar 3 golpes o cansa: ajoelha 5–10 s, bata!", "Alinhado às sombras: armas lunares dão bônus"],
      immune: ["Não congela", "Não dorme", "Regenera se você não bater ou se afastar"],
      gear: ["Walking Cane para desviar dos botes", "Log Suit + Football Helmet (ou melhor)", "Ham Bat ou Dark Sword", "Comida de Sanity para depois (aura forte)"]
    }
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
    tip: "Ele tem 20% de redução de dano. Se for teleportado, volta para a Teetering Junk Pile.",
    fight: {
      attacks: [
        { name: "Junk Mace", dmg: "125 + empurra", dodge: "Golpe de perto; quebra após 3 acertos (golpe errado não conta)." },
        { name: "Laser Cannon", dmg: "até 180", dodge: "Ele para para carregar: saia da linha (raio 8). Quebra após 3 tiros." },
        { name: "Ombrada (Pauldron)", dmg: "54,4 ×2", dodge: "Lute perto da Teetering Junk Pile: lá ele não dá a ombrada." },
        { name: "Lixo arremessado", dmg: "30", dodge: "Só se você fugir perto do Junk Yard; não fuja correndo por lá." }
      ],
      weak: ["Cada arma quebra após 3 usos", "Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Laser só aparece depois do Celestial Champion"],
      immune: ["20% de redução de dano"],
      gear: ["Log Suit + Football Helmet (ou melhor)", "Ham Bat ou Dark Sword", "Walking Cane para sair da linha do laser", "Cura (vários golpes de 100+)"]
    }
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
    tip: "Ele é perigoso de atacar enquanto está se movendo. A digestão causa dano, mas não mata.",
    fight: {
      attacks: [
        { name: "Investida e mordida", dmg: "10", dodge: "Ele corre quase na sua velocidade: não fuja em linha reta, desvie para os lados." },
        { name: "Engolir e digerir", dmg: "280 (10×28), não mata", dodge: "Se for engolido você fica com no mínimo 1 de vida; cure-se logo ao sair." },
        { name: "Corpo em movimento", dmg: "", dodge: "Não bata nele andando; ataque quando parar ou enquanto digere alguém." },
        { name: "Aura de sanidade", dmg: "-400 sanidade/min", dodge: "Leve comida ou chapéu de sanidade; a luta drena rápido." }
      ],
      weak: ["Fica atordoado digerindo: janela grande para bater", "Digerir Pigs, Merms ou Bunnymen também o atordoa"],
      immune: ["Não congela (Ice Staff)", "Não dorme (Sleep Dart)", "Destrói estruturas no caminho"],
      gear: ["Dark Sword ou Ham Bat", "Armadura (Log Suit/Night Armour)", "Comida de cura para depois da digestão", "Lute longe da base: ele quebra estruturas"]
    }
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
    tip: "Na Lua Cheia, minerar a escultura gera a versão Clockwork. Chess Pieces feitas de Moon Shard não viram sombras.",
    fight: {
      attacks: [
        { name: "Knight: golpe corpo a corpo", dmg: "40 / 90 / 150", dodge: "Alcance grande e muito rápido; recue logo após o golpe dele (a cada 3/2,5/2 s)." },
        { name: "Bishop: nuvem de morcegos", dmg: "20 / 35 / 60", dodge: "Saia do alcance da nuvem (como o Sporecloud do Toadstool); ataca a cada 12–15 s." },
        { name: "Rook: teleporte por trás", dmg: "45 / 100 / 165", dodge: "Ele surge atrás de você; ande assim que ele sumir. Ataca a cada 5–6 s." }
      ],
      weak: ["Dano por nível 1/2/3; peça morta sobe o nível das outras", "Separe e mate uma por vez para controlar o nível"],
      immune: ["Não congelam (Ice Staff)", "Não dormem (Sleep Dart)"],
      gear: ["Night Armour ou Log Suit + Football Helmet", "Dark Sword ou Ham Bat", "Walking Cane para kitar o Knight", "Comida de cura e de sanidade (-100/min)"]
    }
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
    tip: "A versão da superfície não ataca e morre ao amanhecer. A das Caves luta de verdade.",
    fight: {
      attacks: [
        { name: "Golpe com a cabeça", dmg: "100", dodge: "Acerta tudo na direção do golpe; afaste-se para o lado entre ataques (a cada 4 s)." },
        { name: "Cerca de ossos", dmg: "", dodge: "Com pouca vida ele bate no chão e prende todos; os ossos somem em segundos." },
        { name: "Aura de sanidade", dmg: "-400 sanidade/min", dodge: "Leve comida ou itens de sanidade; ao montar ele você perde 40 na hora." }
      ],
      weak: ["Versão mais fraca do Ancient Fuelweaver: bom treino"],
      immune: ["Não congela (Ice Staff)", "Não dorme (Sleep Dart)"],
      gear: ["Armadura (Night Armour, Log Suit ou Thulecite Suit)", "Dark Sword ou Ham Bat", "Comida de cura e de sanidade"]
    }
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
    tip: "Ao derrotá-lo, as Ruins se regeneram, o Ancient Guardian volta e aparece uma Beckoning Hand. Dar 5 Dreadstones a ela abre a Shadow Rift.",
    fight: {
      attacks: [
        { name: "Golpe direto", dmg: "100", dodge: "Ataca a cada 3 s e de perto (alcance 2,4); bata e dê um passo para trás." },
        { name: "Osso para cima", dmg: "80", dodge: "Mantenha a armadura em dia e não fique parado à frente dele." },
        { name: "Jaula / armadilha de ossos", dmg: "", dodge: "Prende quem está perto; saia da área quando os ossos surgirem no chão." },
        { name: "Woven Shadows (fase 2)", dmg: "cura 400 cada", dodge: "Até 20 rastejam até ele; mate antes que cheguem (1 de vida, use dano em área)." },
        { name: "Escudo + controle mental", dmg: "bloqueia 100%", dodge: "Só insanos batem nas 6 Unseen Hands; recupere sanidade logo para evitar o controle." }
      ],
      weak: ["Woven Shadows morrem com dano em área (Weather Pain)", "Escudo cai ao destruir as 6 Unseen Hands"],
      immune: ["Não congela (Ice Staff)", "Não dorme (Sleep Dart)", "Escudo bloqueia todo o dano até as mãos caírem"],
      gear: ["Thulecite Suit ou Night Armour + capacete", "Dark Sword, Thulecite Club ou Brightshade Sword", "Weather Pain para limpar as Woven Shadows", "Muita cura e itens para subir sanidade"]
    }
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
    tip: "Abaixo de 50% de vida, ele se divide em dois com a mesma vida.",
    fight: {
      attacks: [
        { name: "Mordida", dmg: "50 + 20 planar", dodge: "Ataca a cada 2 s de perto; bata e recue." },
        { name: "Bote (chomp)", dmg: "50 + 20 planar", dodge: "Até 3 botes seguidos (alcance 4); desvie para os lados, cooldown de 6 s." },
        { name: "Agarrar a cabeça", dmg: "5 + 2 planar a cada 0,6 s", dodge: "Tire-o da cabeça rápido para deixá-lo atordoado." },
        { name: "Divisão (50% de vida)", dmg: "", dodge: "Vira 2 clones com a mesma vida; foque um de cada vez." }
      ],
      weak: ["Puxá-lo da cabeça rápido o atordoa", "Eletricidade (ex.: WX-78) o solta da cabeça"],
      immune: ["Proteção planar (reduz dano comum)"],
      gear: ["Arma com dano planar (Brightshade/Void)", "Armadura com defesa planar", "Comida de cura", "Sanidade: aura de -100/min"]
    }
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
    tip: "As Rock Lobsters próximas ficam agressivas, mas só assistem a luta.",
    fight: {
      attacks: [
        { name: "Corte em linha reta", dmg: "100 + 20 planar", dodge: "Difícil recuar dele: dê um passo para o lado. Ataca a cada 3 s." },
        { name: "Avanço duplo", dmg: "100 + 20 planar", dodge: "Avança 2× seguidas e atravessa estruturas; espere o 2º antes de voltar." },
        { name: "Avanço em fúria", dmg: "100 + 20 planar", dodge: "Abaixo de 50% pode avançar até 5×; fique andando para os lados." }
      ],
      weak: ["Lento (velocidade 2): fácil de alcançar e de fugir"],
      immune: ["Proteção planar (reduz dano comum)", "Não dorme", "Não se esconde como o Rock Master comum"],
      gear: ["Arma com dano planar (Brightshade/Void)", "Armadura com defesa planar", "Comida de cura e de sanidade (-100/min)"]
    }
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
    tip: "Quando digere um jogador, ele solta 3 Dread Mites. Com metade da vida, fica 50% mais rápido.",
    fight: {
      attacks: [
        { name: "Investida e mordida", dmg: "10 + 10 planar", dodge: "Desvie para os lados; abaixo de 50% de vida ele fica 50% mais rápido." },
        { name: "Engolir e digerir", dmg: "380 (10×38), não mata", dodge: "Você sai com no mínimo 1 de vida; cure-se e mate os 3 Dread Mites que ele solta." },
        { name: "Aura de sanidade", dmg: "-400 sanidade/min", dodge: "Engolido perde mais 76; leve itens de sanidade." }
      ],
      weak: ["Fica parado digerindo: janela para bater"],
      immune: ["Proteção planar (reduz dano comum)", "Não congela", "Não dorme"],
      gear: ["Arma com dano planar (Brightshade/Void)", "Armadura com defesa planar", "Muita comida de cura", "Lute longe da base: ele quebra estruturas"]
    }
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
    tip: "Ela não pega fogo, não dorme e não congela. Projéteis que acertam nela viram Swarming Horrors.",
    fight: {
      attacks: [
        { name: "Golpe em arco", dmg: "112 + 30 planar", dodge: "Arco de 180° com empurrão (alcance 4,5); fique fora da frente dela." },
        { name: "Contra-ataque de vinhas", dmg: "112 + 30 planar", dodge: "Usa quando você bate de perto e quebra estruturas; prefira atacar à distância." },
        { name: "Vinhas perseguidoras", dmg: "75", dodge: "Abaixo de 85% elas prendem e empurram; montado num Beefalo você não fica preso." },
        { name: "Swarming Horrors", dmg: "25 + 30 planar", dodge: "Teleguiados; só perdem o rastro no escuro total. Bone Armor bloqueia um." },
        { name: "Grim Harriers (fase final)", dmg: "50", dodge: "Com 35% ou 20% de vida surgem até 12; a Queen's Torch os espanta." }
      ],
      weak: ["Queen's Torch e Night Light resistem às Horror Hands", "Ataque à distância: Gloomerang, Howlitzer ou Brightshade Staff", "Ela absorve projéteis nas fases dos Swarming Horrors"],
      immune: ["Não pega fogo, não dorme, não congela", "Proteção planar (reduz dano comum)", "Absorve projéteis em fases alternadas"],
      gear: ["Magiluminescence ou Enlightened Crown (luz)", "Brightshade Helm: não é alvo dos Horrors", "Void Robe + Miner Hat para a sanidade", "Queen's Torch nas próximas tentativas"]
    }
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
    tip: "Ela não congela, não pega fogo e não dorme. Depois da vitória, o Great Depths Worm volta a aparecer sempre até um Blighted ser derrotado.",
    fight: {
      attacks: [
        { name: "Portais de sombras", dmg: "~169 + 35 planar", dodge: "Invoca Shrieks, Jitters, Rictuses e Rasps; quebre outcrops no caminho dos Jitters." },
        { name: "Ataque subterrâneo", dmg: "~169 + 35 planar", dodge: "Vira gosma e persegue (~3 s) deixando lentidão; continue correndo até ele emergir." },
        { name: "Optic Blast", dmg: "~169 + 40 planar", dodge: "Laser que segue você e empurra; corra em círculo, longe de outros perigos." },
        { name: "Dreadstone Outcrops", dmg: "50 + 45 planar", dodge: "Surgem sob você ou à frente; não pare. Com pouca sanidade vêm a cada 4 s." }
      ],
      weak: ["Outcrops quebram em 3 golpes de Pick/Axe reforçado", "Não tem contra-ataque à luz como a Shrouded Queen"],
      immune: ["Não pega fogo, não dorme, não congela", "Proteção planar (reduz dano comum)"],
      gear: ["Void Cowl + Void Robe (defesa planar e sanidade)", "Gloomerang (combina com o Void Cowl)", "Star Caller's Staff para iluminar a arena", "Brightshade Smasher para os outcrops"]
    }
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
    tip: "Leve Boat Patches para consertar o barco, porque ele adora mergulhar e abrir vazamentos.",
    fight: {
      attacks: [
        { name: "Bicada em área", dmg: "75", dodge: "Bata e recue antes do próximo golpe (a cada ~4 s); no mar ela também gera 3 ondas." },
        { name: "Mergulho com ondas", dmg: "", dodge: "Abaixo de 66% ela mergulha e foge: as ondas molham (+9 Wetness) e empurram o barco." },
        { name: "Rasante nos mastros", dmg: "", dodge: "Abaixo de 33% ela destrói todo Mast no caminho: tenha remos ou mastros extras." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Cada Mast destruído solta 3+ Malbatross Feathers"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Ham Bat ou Dark Sword", "Boat Patches e um Oar de reserva", "Algo contra Wetness (Umbrella ou roupa à prova d'água)"]
    }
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
    tip: "A Pearl's Pearl conta como 3 gemas de cada cor. O Inactive Celestial Tribute afunda: puxe com o Pinchin' Winch.",
    fight: {
      attacks: [
        { name: "Imposing Claws", dmg: "40–90", dodge: "Fique fora do alcance (~4 unidades). Mate todas juntas: mortas uma a uma voltam em 15 s." },
        { name: "Cannon Towers", dmg: "20–100", dodge: "Dano cresce com as gemas; o tiro também acerta 60% em volta. Não pare no mesmo lugar." },
        { name: "Geysers", dmg: "", dodge: "Surgem 8 s após o aviso e jorram a cada 2 s: saia de perto (raio 4,5) com o barco." },
        { name: "Cura com barreira", dmg: "", dodge: "Quebre um Ice Spike para estourar a barreira e bata nele quando for pegar pedra." },
        { name: "Crab Guards e Knights", dmg: "", dodge: "Guards vêm na fase de cura; Knights abaixo de 35% de vida. Mate antes de focar o rei." }
      ],
      weak: ["Congela com 3 Ice Staff (+1 por Blue Gem)", "Bater no taunt encerra o taunt cedo", "Menos de 5 Orange Gems: golpe cancela a cura"],
      immune: ["Não dorme", "Resistente a explosivos", "Intocável com a Ice Barrier intacta"],
      gear: ["Boat resistente + Boat Patches", "Log Suit + Football Helmet", "Pick/Axe para quebrar a Ice Barrier", "Ice Staff para congelar"]
    }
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
    tip: "Desvie andando para os lados. Se ficar preso entre paredes de gelo, quebre-as com uma Pick/Axe.",
    fight: {
      attacks: [
        { name: "Combo de patadas", dmg: "37,5", dodge: "Circule para os lados: o ataque é frontal e pode cancelar antes do rabo." },
        { name: "Paredes de gelo", dmg: "", dodge: "Ande para os lados antes das paredes subirem; preso, quebre com Pick/Axe." },
        { name: "Torpedo sob o gelo", dmg: "", dodge: "Afaste-se o máximo de onde a barbatana sumiu; ele acerta na saída e na queda." }
      ],
      weak: ["Congela com 4 disparos do Ice Staff", "Dorme com 4 Sleep Darts", "Atordoado após o deslize: hora de bater muito"],
      immune: [],
      gear: ["Log Suit + Football Helmet", "Ham Bat ou 2 Dark Swords", "Pick/Axe para quebrar Ice Spikes", "Lanterns extras (ele arremessa a sua)"]
    }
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
    items: ["iridescentgem", "astraldetector", "altarpieces", "pearlspearl", "inactivetribute", "pinchinwinch", "sanctum", "restrainedstatic", "scrap", "moongleam", "moonshard", "celestialorb", "doodad"],
    requirements: [
      "Astral Detector, liberado no Ancient Archive",
      "As 3 Celestial Altar Pieces (mineradas das Inviting Formations na Lunar Island)",
      "Inactive Celestial Tribute (do Crab King com a Pearl's Pearl)",
      "Celestial Sanctum (2 partes, achadas com o Astral Detector)",
      "Para o Lunar Siphonator: 1 Restrained Static, 8 Scrap, 15 Moongleams, 30 Moon Shards, Celestial Orb e 2 Electrical Doodads"
    ],
    steps: [
      "Ative o Ancient Archive com uma Iridescent Gem e libere o Astral Detector.",
      "Ache e junte as peças do Celestial Altar, do Celestial Tribute e do Celestial Sanctum.",
      "Na Lunar Island, monte cada estrutura sobre uma Celestial Fissure, em triângulo.",
      "Aparece a Mysterious Energy e começa a Moonstorm. Encontre o Wagstaff nela para ganhar o blueprint do Lunar Siphonator.",
      "Construa o Lunar Siphonator sobre a Mysterious Energy e melhore até o fim: o Celestial Champion aparece."
    ],
    respawn: "Pode ser chamado de novo com o Lunar Siphonator",
    drops: ["Enlightened Shard", "Moon Shard x13–26", "Moon Rock x8–14", "Infused Moon Shard x6–12", "Sketch da Celestial Champion Figure"],
    tip: "Entregar o Enlightened Shard ao Grainy Transmission abre as Lunar Rifts e muda o mundo para sempre.",
    fight: {
      attacks: [
        { name: "F1: Rolagem + pancadas", dmg: "125 + 50", dodge: "Saia da linha da rolagem (ele muda de direção); depois de acertar ele bate no chão em área." },
        { name: "F2: Giro e golpe", dmg: "100", dodge: "O giro copia sua velocidade inicial: equipe Walking Cane ou Magiluminescence depois que ele começar." },
        { name: "F2: Greater Gestalts", dmg: "180", dodge: "A cada pancada no chão saem 5 Gestalts na sua direção: ande de lado e mantenha distância." },
        { name: "F3: Lasers", dmg: "90 + 10 Enlightenment", dodge: "Três lasers em semicírculos ou raios: fique longe e ande entre as linhas; furam barcos." },
        { name: "F3: Enlightening Snares", dmg: "37,5 (pulso dá sono)", dodge: "Fique longe entre pulsos; quebre com Pickaxe (3 golpes, dá Moon Shards)." }
      ],
      weak: ["Moonglass Spikes quebram com 1 golpe de Pickaxe", "F3 foge de quem chega perto: use ataque à distância"],
      immune: ["Não congela e não dorme", "F1 bloqueia 80% do dano (escudo e Gestalts)", "Se descarregar a área, cura muito (F2/F3)"],
      gear: ["Armadura forte (Bone Armor ou Thulecite Suit)", "Walking Cane ou Magiluminescence para o giro", "Pickaxe para spikes e snares", "Comida de cura e sanidade (Enlightenment)"]
    }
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
      "Uma Lunar Rift ativa no mundo",
      "Derrotar um Deerclops"
    ],
    steps: [
      "Com uma Lunar Rift aberta, derrote um Deerclops.",
      "Um Incursive Gestalt possui a carcaça.",
      "O Deerclops volta como Crystal Deerclops."
    ],
    respawn: "A cada Deerclops morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Rot x3–4", "Ice x1–2", "Sketch da Crystal Deerclops Figure"],
    tip: "Queimar a carcaça com uma Torch antes da possessão impede a luta. Ele é um dos 3 mutantes da missão do Wagstaff.",
    fight: {
      attacks: [
        { name: "Patada em área", dmg: "75 + 30 planar + congela", dodge: "Congela na hora e o próximo golpe arremessa: não troque golpes, saia do alcance (~5)." },
        { name: "Arremesso de cristal", dmg: "", dodge: "Saia do círculo marcado no chão antes do cristal cair; ele congela quem fica." },
        { name: "Aura de gelo", dmg: "Freezing", dodge: "O gelo nos passos dele te deixa lento e congelando: não fique em cima." },
        { name: "Frenesi (combo x3)", dmg: "75 + 30 planar", dodge: "Após o atordoamento ele segue você e bate até 3 vezes: mantenha distância." }
      ],
      weak: ["Fogo atordoa após ele usar os 2 cristais das costas", "Fire Staff, Fire Dart ou Fiery Pen de longe", "Atordoado a aura some: hora de bater"],
      immune: ["Não congela e não dorme", "Planar Entity Protection", "Só pega fogo de novo após 1200 de dano"],
      gear: ["Armadura com Planar Defense", "Brightshade Sword ou Shadow Reaper", "Fire Staff ou Fire Darts para atordoar", "Thermal Stone quente ou roupa de inverno"]
    }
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
      "Uma Lunar Rift ativa no mundo",
      "Derrotar um Bearger"
    ],
    steps: [
      "Com uma Lunar Rift aberta, derrote um Bearger.",
      "Um Incursive Gestalt possui a carcaça.",
      "Ele volta como Armored Bearger."
    ],
    respawn: "A cada Bearger morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Rot x3–4", "Sketch da Armored Bearger Figure"],
    tip: "Queime a carcaça com uma Torch ou um Fire Staff se não quiser lutar.",
    fight: {
      attacks: [
        { name: "Patada", dmg: "87,5 + 30 planar", dodge: "Ele repete enquanto você estiver no alcance (~6): bata e recue antes do próximo (a cada ~3 s)." },
        { name: "Pancada no chão", dmg: "", dodge: "Gera onda de choque em volta: afaste-se quando ele erguer a pata." },
        { name: "Sentada (butt-slam)", dmg: "", dodge: "Após 800 de dano: não fique atrás dele nem longe demais (ele investe e senta)." }
      ],
      weak: ["2 golpes planares logo após a sentada o atordoam", "Congela com 4 disparos do Ice Staff", "Brightshade Staff ou Howlitzer facilitam o atordoamento"],
      immune: ["Não dorme", "Planar Entity Protection"],
      gear: ["Armadura com Planar Defense", "Arma planar (Brightshade Sword/Staff)", "Ice Staff para congelar", "Comida de cura"]
    }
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
      "Uma Lunar Rift ativa no mundo",
      "Derrotar um Varg"
    ],
    steps: [
      "Depois de abrir as Rifts, siga os Suspicious Dirt Piles com dentes e marcas de garra.",
      "Eles levam a um Varg e seus Hounds comendo um Koalefant.",
      "Derrote o Varg com uma Lunar Rift ativa: o Gestalt possui a carcaça e ele volta como Possessed Varg."
    ],
    respawn: "A cada Varg morto enquanto houver uma Lunar Rift ativa",
    drops: ["Pure Brilliance x1–2", "Moon Shard x3–6", "Rot x2–3", "Sketch da Possessed Varg Figure"],
    tip: "Derrotar os 3 mutantes (Crystal Deerclops, Armored Bearger e Possessed Varg) completa a missão do Grainy Transmission e dá a Spark Ark.",
    fight: {
      attacks: [
        { name: "Mordida", dmg: "50 + 30 planar", dodge: "Costuma morder 2–3 vezes antes do sopro: recue quando ele avançar." },
        { name: "Sopro de chama fria", dmg: "20 + 30 planar (3x/s)", dodge: "Ele vira de um lado ao outro: fique atrás dele ou longe, e acerte golpe planar para atordoar." },
        { name: "Uivo com Hounds", dmg: "", dodge: "Chama 2 Hounds por vez que viram Horror Hounds ao morrer: mate-os no atordoamento." }
      ],
      weak: ["Golpe planar durante o sopro o atordoa", "Fugir por 10 s faz ele pular direto para o sopro", "Congela com 3 disparos do Ice Staff"],
      immune: ["Não dorme", "Planar Entity Protection"],
      gear: ["Armadura com Planar Defense", "Arma planar (Brightshade Sword)", "Ice Staff para congelar", "Comida de cura e sanidade (aura -400/min)"]
    }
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
      "Depois dos 3 mutantes, o Notional Fabricator aparece na Hermit Island e o Grainy Transmission dá as instruções.",
      "Preencha a ilha com Substrate Extrapolators até surgir o Undisclosed Construct.",
      "Capture Gestalts com Phasmo-Encapsulators e entregue-os.",
      "Ao colocar o 6º Phasmo-Encapsulator, o Celestial Revenant aparece."
    ],
    respawn: "Depois do Celestial Scion: monte o W.A.R.B.O.T. e coloque 6 Phasmo-Encapsulators em volta",
    drops: ["Pure Brilliance x2", "Moon Rock x3–5", "Moon Shard x2–5", "Infused Moon Shard x2–5"],
    tip: "Os ataques são os mesmos da fase 1 do Celestial Champion, mas ele causa 30 de dano planar e regenera vida.",
    fight: {
      attacks: [
        { name: "Rolagem", dmg: "125 + 30 planar", dodge: "Saia da linha da rolagem; ele muda de direção de repente e destrói estruturas." },
        { name: "Pancadas em área", dmg: "50 + 30 planar", dodge: "Depois de acertar alguém ele bate no chão várias vezes: afaste-se logo." },
        { name: "Chamar Gestalts", dmg: "", dodge: "Gestalts saem em direções aleatórias e dão sono: fique longe deles." }
      ],
      weak: ["Sem ataques, ele regenera 200 de vida a cada 2 s: não pare", "Ao cair, capture logo com Phasmo-Encapsulator"],
      immune: ["Não congela e não dorme", "Bloqueia 80% do dano com o escudo", "Planar Entity Protection"],
      gear: ["Armadura com Planar Defense", "Arma planar (Brightshade Sword)", "Phasmo-Encapsulator pronto para a captura", "Comida de cura"]
    }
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
    tip: "Abaixo de 17.000 de vida, ele dispara mísseis que perseguem fontes de calor. Afaste fogueiras e Thermal Stones quentes.",
    fight: {
      attacks: [
        { name: "Pancada de perto", dmg: "", dodge: "Só usa com alvo colado e empurra: bata e recue um pouco." },
        { name: "Salto triplo", dmg: "", dodge: "Pula 3 vezes antes de cair em você: fique parado e ande logo antes do pouso." },
        { name: "Mísseis de calor", dmg: "", dodge: "Abaixo de 17.000: miram fontes de calor e quem não está Freezing. Afaste fogueiras." },
        { name: "Feixe lunar", dmg: "40/s Lunar Burning", dodge: "Abaixo de 9.000: preveja a linha e continue andando; o feixe cura o boss." },
        { name: "Warblers e Terramites", dmg: "45 (Warblers)", dodge: "Warblers atiram para baixo; Terramites giram em volta (armadura dura bloqueia 50%)." }
      ],
      weak: ["Ficar Freezing (Ice Crystaleyezer) evita os mísseis", "WX-78 com Refrigerant Circuit não é alvo dos mísseis", "Jellybeans compensam o dano do frio"],
      immune: ["Não congela e não dorme", "Imune a dano elétrico", "Planar Entity Protection"],
      gear: ["Armadura dura e com Planar Defense", "Lazy Explorer para fugir do salto", "Garlic Powder ou buff de resistência", "Shadow Maul para baixar sanidade antes do Scion"]
    }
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
    tip: "Na primeira vitória, o Wagstaff vai embora para sempre, o que muda o mundo de vez. Não dá para teleportá-lo com o Telelocator Staff.",
    fight: {
      attacks: [
        { name: "Investida", dmg: "191,25 + 35 planar", dodge: "Após um breve preparo ele dispara reto: saia para o lado assim que ele parar." },
        { name: "Grito e pancada", dmg: "25 Lunar Burning (campo)", dodge: "Deixa um cone de chão em chamas lunares: não fique nem lute dentro dele." },
        { name: "Supernova", dmg: "40/s Lunar Burning", dodge: "Abaixo de 65%: carrega ~5 s e explode ~6 s. Esconda-se atrás de uma W.A.R.B.O.T. Leg." }
      ],
      weak: ["As 3 W.A.R.B.O.T. Legs bloqueiam a Supernova", "Não segue quem sai da arena: saia para se curar"],
      immune: ["Não congela, não dorme e não fica molhado", "Planar Entity Protection", "Se todos morrerem, volta ao centro com vida cheia"],
      gear: ["Armadura com Planar Defense", "Arma planar (Brightshade Sword)", "Garlic Powder ou buff de resistência", "Comida de cura; sanidade baixa no início (Enlightenment)"]
    }
  }
];
