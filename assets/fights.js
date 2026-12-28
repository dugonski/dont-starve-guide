/*
 * O que levar para cada luta.
 *
 * GEAR: equipamentos, comida e materiais (nomes em inglês, como no jogo).
 *   name   – nome
 *   recipe – ingredientes para fazer { id: quantidade }
 *   makes  – quantos saem por receita (padrão 1)
 *   at     – estação onde se faz
 *   from   – de onde vem, quando não tem receita
 *   reuse  – não se gasta na luta (na soma dos objetivos conta uma vez só)
 *   stat   – o que faz, em poucas palavras (aparece no inventário dos objetivos)
 *   img    – imagem em assets/img/<img>.webp (padrão gear/<id>)
 *
 * FIGHTS: para cada boss, com ids de GEAR ou de window.ITEMS:
 *   spawn  – em uma linha, como o boss aparece
 *   summon – tudo que é preciso para invocar ou alcançar. Quando são muitas etapas,
 *            é uma lista de [título, itens]; o app junta tudo em um objeto só
 *   bonus  – [título, itens] que vale levar junto, mas não conta como "falta"
 *   fight  – arma, armadura e cura
 *   help   – ajuda bastante, mas não é obrigatório (não conta como "falta")
 *   tips   – o que saber durante a luta
 *   plan   – como matar, em ordem (nas lutas que travam o endgame). Na ficha, entra no lugar das tips
 *
 * SLOTS: categorias do inventário dos objetivos, com os itens de cada uma e os 3 que formam o ícone dela.
 *
 * As quantidades de "fight" são sugestões com folga para 1 jogador de Wilson,
 * estimadas pela vida e pelo dano do boss na Don't Starve Wiki (dezembro de 2026).
 */
window.GEAR = {
  // Armas
  hambat: { name: "Ham Bat", stat: "59,5 de dano", recipe: { pigskin: 1, twigs: 2, meat: 2 }, at: "Alchemy Engine", reuse: true },
  darksword: { name: "Dark Sword", stat: "68 de dano", recipe: { nightmarefuel: 5, livinglog: 1 }, at: "Shadow Manipulator" },
  bsword: { name: "Brightshade Sword", stat: "38 + 30 planar", recipe: { brilliance: 4, husk: 3 }, at: "Brightsmithy" },
  weatherpain: { name: "Weather Pain", stat: "tornado", recipe: { downfeather: 10, goathorn: 1, gears: 1 }, at: "Alchemy Engine" },
  // Armaduras
  helmet: { name: "Football Helmet", stat: "bloqueia 80%", recipe: { pigskin: 1, rope: 1 }, at: "Alchemy Engine" },
  logsuit: { name: "Log Suit", stat: "bloqueia 80%", recipe: { log: 8, rope: 2 }, at: "Science Machine" },
  beehat: { name: "Beekeeper Hat", stat: "80% das abelhas", recipe: { silk: 8, rope: 1 }, at: "Alchemy Engine" },
  bhelm: { name: "Brightshade Helm", stat: "bloqueia 80%", recipe: { brilliance: 4, husk: 2 }, at: "Brightsmithy" },
  barmor: { name: "Brightshade Armor", stat: "bloqueia 80%", recipe: { brilliance: 4, husk: 4 }, at: "Brightsmithy" },
  vcowl: { name: "Void Cowl", stat: "bloqueia 80%", recipe: { horror: 4, tatters: 2 }, at: "Shadowcraft Plinth" },
  vrobe: { name: "Void Robe", stat: "bloqueia 80%", recipe: { horror: 4, tatters: 4 }, at: "Shadowcraft Plinth" },
  // Cura
  pierogi: { name: "Pierogi", stat: "cura 40", recipe: { meat: 1, egg: 1, veggie: 1, twigs: 1 }, at: "Crock Pot" },
  // Apoio
  thermal: { name: "Thermal Stone", stat: "frio e calor", recipe: { rocks: 10, pickaxe: 1, flint: 3 }, at: "Alchemy Engine", reuse: true },
  cane: { name: "Walking Cane", stat: "25% mais rápido", recipe: { tusk: 1, gold: 2, twigs: 4 }, at: "Alchemy Engine", reuse: true },
  flute: { name: "Pan Flute", stat: "faz dormir", recipe: { reeds: 5, mandrake: 1, rope: 1 }, at: "Prestihatitator", reuse: true },
  lazyexplorer: { name: "The Lazy Explorer", stat: "teleporte curto", recipe: { nightmarefuel: 2, cane: 1, orangegem: 2 }, at: "Ancient Pseudoscience Station", reuse: true },
  nightmareamulet: { name: "Nightmare Amulet", stat: "deixa insano", recipe: { gold: 6, nightmarefuel: 4, purplegem: 2 }, at: "Shadow Manipulator", reuse: true },
  lantern: { name: "Lantern", stat: "luz", recipe: { lightbulb: 2, twigs: 3, rope: 2 }, at: "Alchemy Engine", reuse: true },
  umbrella: { name: "Umbrella", stat: "chuva", recipe: { twigs: 6, pigskin: 1, silk: 2 }, at: "Science Machine", reuse: true },
  goggles: { name: "Desert Goggles", stat: "Sandstorm", recipe: { fashiongoggles: 1, pigskin: 1 }, at: "seu inventário, com o blueprint pescado no Oasis", reuse: true },
  torch: { name: "Torch", stat: "luz e fogo", recipe: { cutgrass: 2, twigs: 2 }, at: "seu inventário" },
  wall: { name: "Stone Wall", stat: "barreira", recipe: { cutstone: 2 }, makes: 6, at: "Alchemy Engine" },
  waterballoon: { name: "Water Balloon", stat: "apaga fogo", recipe: { mosquitosack: 2, ice: 1 }, makes: 4, at: "Science Machine" },
  pinecone: { name: "Pine Cone", stat: "acalma Treeguard", from: "Cai dos Evergreens médios e grandes quando você corta." },
  anchor: { name: "Anchor Kit", stat: "segura o barco", recipe: { boards: 2, rope: 3, cutstone: 3 }, at: "Think Tank", reuse: true },
  boatpatch: { name: "Boat Patch", stat: "conserta o barco", recipe: { log: 2, stinger: 1 }, at: "seu inventário" },

  // Só para o inventário dos objetivos
  glasscutter: { name: "Glass Cutter", stat: "68 de dano", from: "Faça com 1 Log e 5 Moon Shard, perto de um Lunar Altar." },
  thuleciteclub: { name: "Thulecite Club", stat: "59,5 de dano", from: "Faça com 3 Living Log, 4 Thulecite e 4 Nightmare Fuel, na Ancient Pseudoscience Station." },
  tentaclespike: { name: "Tentacle Spike", stat: "51 de dano", from: "Cai dos Tentacles do Marsh (50%)." },
  spear: { name: "Spear", stat: "34 de dano", recipe: { twigs: 2, rope: 1, flint: 1 }, at: "Science Machine" },
  morningstar: { name: "Morning Star", stat: "mais dano em molhado", from: "Faça com 1 Volt Goat Horn, 2 Electrical Doodad e 2 Nitre, na Alchemy Engine." },
  shadowreaper: { name: "Shadow Reaper", stat: "38 + 18 planar", recipe: { horror: 3, tatters: 1 }, at: "Shadowcraft Plinth" },
  blowdart: { name: "Blow Dart", stat: "100 de dano, 1 uso", from: "Faça com 2 Cut Reeds, 1 Hound's Tooth e 1 Azure Feather, na Science Machine." },
  boomerang: { name: "Boomerang", stat: "27,2 à distância", from: "Faça com 1 Boards, 1 Silk e 1 Charcoal, na Alchemy Engine." },
  thulecitecrown: { name: "Thulecite Crown", stat: "bloqueia 90%", from: "Faça com 4 Thulecite e 4 Nightmare Fuel, na Ancient Pseudoscience Station." },
  dreadhelm: { name: "Dreadstone Helm", stat: "bloqueia 90%", from: "Faça com 4 Dreadstone e 4 Pure Horror. O blueprint vem do Nightmare Werepig." },
  bonehelm: { name: "Bone Helm", stat: "bloqueia 70%", from: "Cai do Reanimated Skeleton." },
  beequeencrown: { name: "Bee Queen Crown", stat: "bloqueia 70%", from: "Cai da Bee Queen." },
  enlightenedcrown: { name: "Enlightened Crown", stat: "luz e sanidade", from: "Cai do Celestial Champion." },
  tam: { name: "Tam o' Shanter", stat: "sanidade e frio", from: "Cai do MacTusk (25%).", reuse: true },
  minerhat: { name: "Miner Hat", stat: "luz", from: "Faça com 1 Straw Hat, 1 Gold Nugget e 1 Fireflies, na Alchemy Engine.", reuse: true },
  moggles: { name: "Moggles", stat: "visão noturna", from: "Faça com 2 Moleworm, 2 Electrical Doodad e 1 Glow Berry, na Alchemy Engine.", reuse: true },
  beefalohat: { name: "Beefalo Hat", stat: "segura o frio", from: "Faça com 8 Beefalo Wool e 1 Beefalo Horn, na Science Machine.", reuse: true },
  marblesuit: { name: "Marble Suit", stat: "95%, 30% mais lento", from: "Faça com 6 Marble e 2 Rope, na Alchemy Engine." },
  thulecitesuit: { name: "Thulecite Suit", stat: "bloqueia 90%", from: "Faça com 6 Thulecite e 4 Nightmare Fuel, na Ancient Pseudoscience Station." },
  dreadarmor: { name: "Dreadstone Armor", stat: "bloqueia 90%", from: "Faça com 6 Dreadstone e 4 Pure Horror. O blueprint vem do Nightmare Werepig." },
  nightarmor: { name: "Night Armor", stat: "95%, tira sanidade", from: "Faça com 5 Nightmare Fuel e 3 Papyrus, no Shadow Manipulator." },
  bonearmor: { name: "Bone Armor", stat: "anula 1 golpe a cada 5 s", from: "Cai do Reanimated Skeleton." },
  scalemail: { name: "Scalemail", stat: "70%, imune a fogo", from: "Faça com 1 Scales, 1 Log Suit e 3 Pig Skin, na Alchemy Engine." },
  magiluminescence: { name: "Magiluminescence", stat: "luz, 20% mais rápido", from: "Faça com 2 Thulecite, 3 Nightmare Fuel e 1 Yellow Gem, na Ancient Pseudoscience Station.", reuse: true },
  lifeamulet: { name: "Life Giving Amulet", stat: "revive", from: "Faça com 3 Gold Nugget, 2 Nightmare Fuel e 1 Red Gem, no Prestihatitator." },
  backpack: { name: "Backpack", stat: "+8 espaços", recipe: { cutgrass: 4, twigs: 4 }, at: "Science Machine", reuse: true },
  piggyback: { name: "Piggyback", stat: "+12 espaços", recipe: { pigskin: 4, silk: 6, rope: 2 }, at: "Alchemy Engine", reuse: true },
  krampussack: { name: "Krampus Sack", stat: "+14 espaços", from: "Cai do Krampus (1%).", reuse: true },
  dragonpie: { name: "Dragonpie", stat: "cura 40", from: "Crock Pot: 1 Dragon Fruit e 3 ingredientes que não sejam carne." },
  surfnturf: { name: "Surf 'n' Turf", stat: "cura 60", from: "Crock Pot: 2,5 de carne, com 1,5 de peixe." },
  honeyham: { name: "Honey Ham", stat: "cura 30", from: "Crock Pot: mais de 1,5 de carne e 1 Honey." },
  fishsticks: { name: "Fishsticks", stat: "cura 40", from: "Crock Pot: 1 peixe e exatamente 1 Twigs." },
  baconeggs: { name: "Bacon and Eggs", stat: "cura 20", from: "Crock Pot: 2 de ovo e mais de 1 de carne, sem vegetais." },
  trailmix: { name: "Trail Mix", stat: "cura 30", from: "Crock Pot: 1 Roasted Birchnut, 1 Berries e mais 1 fruta." },
  jellybeans: { name: "Jellybeans", stat: "cura 122 em 2 min", from: "Crock Pot: 1 Royal Jelly e 3 ingredientes. Saem 3." },
  honeypoultice: { name: "Honey Poultice", stat: "cura 30", from: "Faça com 1 Papyrus e 2 Honey, na Alchemy Engine." },
  healingsalve: { name: "Healing Salve", stat: "cura 20", from: "Faça com 2 Ashes, 1 Rocks e 1 Spider Gland, na Science Machine." },
  greencap: { name: "Cooked Green Cap", stat: "15 de sanidade", from: "Asse uma Green Cap." },
  boostershot: { name: "Booster Shot", stat: "vida máxima", from: "Faça com 8 Rot, 2 Nitre e 1 Stinger, na Alchemy Engine." },
  icestaff: { name: "Ice Staff", stat: "congela", from: "Faça com 1 Spear e 1 Blue Gem, no Prestihatitator." },
  firestaff: { name: "Fire Staff", stat: "põe fogo", from: "Faça com 2 Nightmare Fuel, 1 Spear e 1 Red Gem, no Shadow Manipulator." },
  telelocator: { name: "Telelocator Staff", stat: "teleporte", from: "Faça com 4 Nightmare Fuel, 2 Living Log e 2 Purple Gem, no Shadow Manipulator." },
  telltaleheart: { name: "Telltale Heart", stat: "revive um amigo", from: "Faça com 3 Cut Grass, 1 Spider Gland e 40 de vida." },

  // Materiais
  pigskin: { name: "Pig Skin" }, twigs: { name: "Twigs" }, meat: { name: "Meat", img: "quest/meat" },
  rope: { name: "Rope", img: "quest/rope" }, log: { name: "Log" }, egg: { name: "Egg" }, veggie: { name: "Vegetable" },
  rocks: { name: "Rocks" }, flint: { name: "Flint", img: "quest/flint" }, gold: { name: "Gold Nugget" }, tusk: { name: "Walrus Tusk" },
  silk: { name: "Silk" }, reeds: { name: "Cut Reeds" }, mandrake: { name: "Mandrake" }, livinglog: { name: "Living Log" },
  downfeather: { name: "Down Feather" }, goathorn: { name: "Volt Goat Horn" }, gears: { name: "Gears" },
  orangegem: { name: "Orange Gem" }, purplegem: { name: "Purple Gem" }, lightbulb: { name: "Light Bulb", img: "quest/lightbulb" },
  fashiongoggles: { name: "Fashion Goggles" }, cutgrass: { name: "Cut Grass" }, cutstone: { name: "Cut Stone", img: "quest/cutstone" },
  boards: { name: "Boards", img: "quest/boards" }, stinger: { name: "Stinger" }, mosquitosack: { name: "Mosquito Sack" }, ice: { name: "Ice" },
  brilliance: { name: "Pure Brilliance" }, husk: { name: "Brightshade Husk" }, horror: { name: "Pure Horror" }, tatters: { name: "Dark Tatters" },
  moonrock: { name: "Moon Rock", img: "quest/moonrock" }, moonshard: { name: "Moon Shard" }, sparkark: { name: "Spark Ark" },

  // Só na aba Rifts
  plinthkit: { name: "Shadowcraft Plinth Kit", stat: "bancada dos itens Void", recipe: { horror: 1, dreadstone: 2, nightmarefuel: 5 }, at: "Ancient Pseudoscience Station" },
  gloomerang: { name: "Gloomerang", stat: "bumerangue, até 27 + 27 planar", recipe: { horror: 4, tatters: 2 }, at: "Shadowcraft Plinth" },
  shadowmaul: { name: "Shadow Maul", stat: "38 + 10 a 22 planar, rouba vida", recipe: { horror: 5, tatters: 2, dreadstone: 3, possessedatrium: 1 }, at: "Shadowcraft Plinth" },
  umbralla: { name: "Umbralla", stat: "guarda-chuva", recipe: { horror: 5, tatters: 1 }, at: "Shadowcraft Plinth" },
  vkit: { name: "Void Repair Kit", stat: "conserta itens Void", recipe: { horror: 1, tatters: 1 }, at: "Shadowcraft Plinth" },
  smithkit: { name: "Brightsmithy Kit", stat: "bancada dos itens Brightshade", recipe: { brilliance: 1, moonrock: 5, moonshard: 5 }, at: "Lunar Altar" },
  bstaff: { name: "Brightshade Staff", stat: "projétil que ricocheteia, 50 usos", recipe: { brilliance: 3, husk: 6 }, at: "Brightsmithy" },
  bbomb: { name: "Brightshade Bomb", stat: "faz 6, 200 planar cada", recipe: { brilliance: 4, husk: 4, infusedshard: 1 }, makes: 6, at: "Brightsmithy" },
  howlitzer: { name: "Howlitzer", stat: "atira Hound's Tooth, 34 + 34 planar", recipe: { brilliance: 3, husk: 3, moonrock: 3, sparkark: 1 }, at: "Brightsmithy" },
  smasher: { name: "Brightshade Smasher", stat: "minera e martela", recipe: { brilliance: 1, husk: 2 }, at: "Brightsmithy" },
  shoevel: { name: "Brightshade Shoevel", stat: "cava e ara", recipe: { brilliance: 1, husk: 2 }, at: "Brightsmithy" },
  bkit: { name: "Brightshade Repair Kit", stat: "conserta itens Brightshade", recipe: { brilliance: 1, husk: 1 }, at: "Brightsmithy" }
};

window.SLOTS = [
  { id: "hand", label: "Armas", icon: ["darksword", "hambat", "glasscutter"], items: ["hambat", "darksword", "glasscutter", "thuleciteclub", "tentaclespike", "spear", "morningstar", "bsword", "shadowreaper", "blowdart", "boomerang"] },
  { id: "head", label: "Head slot", icon: ["thulecitecrown", "helmet", "beehat"], items: ["helmet", "thulecitecrown", "dreadhelm", "beehat", "bhelm", "vcowl", "bonehelm", "beequeencrown", "enlightenedcrown", "tam", "minerhat", "moggles", "beefalohat", "goggles"] },
  { id: "body", label: "Armor slot", icon: ["marblesuit", "logsuit", "thulecitesuit"], items: ["logsuit", "marblesuit", "thulecitesuit", "dreadarmor", "nightarmor", "barmor", "vrobe", "bonearmor", "scalemail", "magiluminescence", "lifeamulet", "nightmareamulet", "backpack", "piggyback", "krampussack"] },
  { id: "cura", label: "Cura", icon: ["dragonpie", "pierogi", "healingsalve"], items: ["pierogi", "dragonpie", "surfnturf", "fishsticks", "honeyham", "trailmix", "baconeggs", "jellybeans", "honeypoultice", "healingsalve", "greencap", "boostershot"] },
  { id: "misc", label: "Misc", icon: ["weatherpain", "flute", "cane"], items: ["flute", "weatherpain", "cane", "thermal", "lantern", "torch", "umbrella", "lazyexplorer", "telelocator", "icestaff", "firestaff", "waterballoon", "wall", "telltaleheart", "pinecone", "boatpatch", "anchor", "axe", "pickaxe", "hammer"] }
];

window.FIGHTS = {
  /* ================= COMEÇO ================= */
  treeguard: {
    spawn: "Corte Evergreens a partir do dia 4. Cada uma tem 1,33% de chance de acordar um.",
    summon: { axe: 1 }, fight: { hambat: 1, helmet: 1, pierogi: 3 }, help: { pinecone: 5 },
    tips: ["Ele é lento: desvie do golpe e acerte 3 ou 4 vezes.", "Para desistir da luta, plante Pine Cones bem perto dele."]
  },
  spiderqueen: {
    spawn: "Passe perto de um Spider Den nível 3 que já cresceu demais.",
    fight: { hambat: 1, helmet: 2, pierogi: 4 }, help: { logsuit: 1 },
    tips: ["Mate as aranhas que ela solta antes de voltar a bater nela.", "Ficar perto dela zera a sanidade em uns 30 segundos."]
  },
  deerclops: {
    spawn: "Vem sozinho no Inverno, por volta do dia 30.",
    fight: { hambat: 1, helmet: 2, pierogi: 6, thermal: 1 }, help: { logsuit: 1, cane: 1 },
    tips: ["Ele ataca a cada 4 segundos: saia de perto quando ele erguer os braços.", "Dois golpes seguidos congelam você. Esquente-se depois do primeiro."]
  },
  moosegoose: {
    spawn: "Chegue perto de um Moose/Goose Nest na Primavera.",
    fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { logsuit: 1, umbrella: 1 },
    tips: ["Dá para acertar 3 golpes entre os ataques.", "A cada 3 ataques ela grita e derruba sua arma: desequipe antes ou afaste-se."]
  },
  antlion: {
    spawn: "No Verão, entregue a Thermal Stone a ele no Oasis Desert.",
    summon: { thermal: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { goggles: 1 },
    tips: ["Entregue uma Thermal Stone fria ou quente para ele virar boss.", "Ele não anda. Saia de cima das Sand Spikes; os Sand Castles em volta somem em uns 15 segundos."]
  },
  bearger: {
    spawn: "Vem sozinho no Outono, a partir do segundo.",
    fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { logsuit: 1, cane: 1 },
    tips: ["Cada golpe dele derruba o que está na sua mão: pegue a arma de volta.", "Não fuja no meio do ataque, porque ele corre atrás e bate no chão."]
  },
  lordfruitflies: {
    spawn: "Deixe 15 plantas crescerem juntas, depois do dia 35.",
    summon: { seeds: 15, gardenhoe: 1, digamajig: 1 },
    fight: { hambat: 1, helmet: 1, pierogi: 2 },
    tips: ["Dá só 25 de dano, mas é rápido e chama Fruit Flies.", "As Fruit Flies têm 100 de vida: 2 golpes de Ham Bat em cada."]
  },

  /* ================= MEIO DE JOGO ================= */
  klaus: {
    spawn: "No Inverno, use a Deer Antler no Loot Stash.",
    summon: { deerantler: 1 }, fight: { hambat: 1, helmet: 4, logsuit: 1, pierogi: 12, thermal: 1 }, help: { cane: 1, flute: 1 },
    tips: ["Dá para acertar 3 golpes entre os ataques, ou 4 com o Walking Cane.", "Não mate os Gem Deer: ele fica enfurecido, com 2,7x mais vida e dano."]
  },
  eyeofterror: {
    spawn: "Ponha o Terrarium no chão e toque nele à noite.",
    summon: { terrarium: 1 }, fight: { hambat: 1, helmet: 2, pierogi: 6 }, help: { cane: 1 },
    tips: ["Quebre os Eggs of Terror antes que virem Suspicious Peepers.", "Abaixo de 3.250 de vida ele investe de 3 a 5 vezes seguidas."]
  },
  malbatross: {
    spawn: "Navegue até um Shoal de Deep Bass.",
    summon: { boat: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8, boatpatch: 4 }, help: { anchor: 1, flute: 1, seafishingrod: 1 },
    tips: ["Acerte 5 ou 6 golpes e corra para o outro lado do barco.", "Use um barco ancorado e sem Mast: ele destrói os mastros."]
  },
  shadowpieces: {
    spawn: "Conserte as 3 Marble Sculptures e minere uma na Lua Nova.",
    summon: { suspiciousmarble: 3, pickaxe: 1 }, fight: { hambat: 1, helmet: 5, logsuit: 2, pierogi: 14 }, help: { cane: 1, lantern: 1, hammer: 1 },
    tips: ["Cada peça que morre deixa as outras mais fortes. No nível 3 não dá para desviar sem bônus de velocidade.", "O Rook aparece atrás de você, e o Bishop vira um enxame em volta de você."],
    plan: [
      "Lute em um lugar aberto, com estrada por perto se der, e leve luz: é noite de Lua Nova.",
      "Comece pelo Knight. No nível 1 ele tem 900 de vida; no 3 seria o mais rápido dos três, com 150 de dano a cada 2 segundos.",
      "Depois o Bishop, já no nível 2 (2.500 de vida). Quando ele virar um enxame de morcegos, saia de dentro; bata quando ele se juntar de novo.",
      "Deixe o Rook por último. No nível 3 ele tem 10.000 de vida e dá 165 de dano, mas só ataca a cada 5 segundos.",
      "O Rook some e surge atrás de você. Ande assim que ele sumir e bata logo depois do golpe.",
      "No nível 3, só dá para desviar com velocidade extra: Walking Cane, Magiluminescence ou estrada. Uma Bone Armor carregada anula cada golpe do Rook.",
      "Mantenha as três a menos de 25 unidades (uns 6 tiles) umas das outras quando uma morrer. Longe disso, elas não sobem de nível e o Shadow Atrium não cai."
    ]
  },
  reanimatedskeleton: {
    spawn: "Monte o Odd Skeleton e use o Shadow Atrium nele. Na superfície, só à noite.",
    summon: { fossil: 8, shadowatrium: 1 }, fight: { hambat: 1, helmet: 2, pierogi: 6 }, help: { lantern: 1, logsuit: 1 },
    tips: ["Ele bate com a própria cabeça a cada 4 segundos, só na direção do alvo.", "Com pouca vida, ele prende você em uma cerca de ossos por alguns segundos."]
  },
  nightmarewerepig: {
    spawn: "Nas Caves, faça os 3 Cracked Pillars vibrarem ao mesmo tempo.",
    summon: { pickaxe: 1, pickaxe_axe: 1 }, fight: { hambat: 1, helmet: 4, pierogi: 12 }, help: { cane: 1, nightmareamulet: 1, lantern: 1 },
    tips: ["Para o salto, corra na diagonal em direção a ele. Depois de 3 erros ele cansa e abre a guarda.", "No começo, mate as Parasitic Shadelings. Só dá para acertá-las com a sanidade baixa."],
    plan: [
      "Fique com a sanidade baixa e mate as Parasitic Shadelings (100 de vida) quando ele as jogar longe. Até lá, ele não toma dano.",
      "No salto, corra na diagonal em direção a ele. Cada erro cansa; com 3, ele cai de joelhos por 5 a 10 segundos.",
      "Bata sem parar enquanto ele descansa. Se você não bater, ele recupera 20 de vida a cada 0,4 segundo.",
      "Abaixo de metade da vida, ele começa a esmagar o chão. Fique ao lado de um Cracked Pillar e saia na hora: o golpe quebra o pilar e solta 3 ou 4 Dreadstones.",
      "Quebre os 3 pilares antes de matá-lo, porque nada mais consegue quebrá-los."
    ]
  },
  scrappywerepig: {
    spawn: "Vasculhe 3 vezes a Teetering Junk Pile, 10 dias depois do Nightmare Werepig.",
    fight: { hambat: 1, helmet: 4, logsuit: 1, pierogi: 12 }, help: { cane: 1 },
    tips: ["Cada ferramenta que ele pega quebra depois de 3 usos.", "Faça-o acertar Junk Piles e Fences para quebrar as armas mais rápido."]
  },
  greatdepthsworm: {
    spawn: "Depois do dia 25, pode vir em um Cave Worm Attack (5% de chance, que vai subindo).",
    fight: { hambat: 1, helmet: 2, pierogi: 8 }, help: { lantern: 1, cane: 1 },
    tips: ["Jogue itens na frente dele: ele para para comer e você bate.", "Ser engolido tira bastante vida, mas não mata."]
  },
  dragonfly: {
    spawn: "Já está na arena dela, no Desert.",
    fight: { hambat: 1, helmet: 6, logsuit: 2, pierogi: 20, wall: 20 }, help: { flute: 1, waterballoon: 5, cane: 1 },
    tips: ["Cerque com Stone Walls as poças de magma para segurar as Lavae.", "Enfurecida, ela dá dano em dobro: use a Pan Flute ou 5 Water Balloons."]
  },
  beequeen: {
    spawn: "Martele a Gigantic Beehive.",
    summon: { hammer: 1 }, fight: { hambat: 1, beehat: 5, logsuit: 3, pierogi: 20 }, help: { flute: 2, cane: 1 },
    tips: ["O Beekeeper Hat segura o dano dela e das Grumble Bees.", "Quando ela gritar e as abelhas acelerarem, toque a Pan Flute."]
  },
  frostjaw: {
    spawn: "Pesque 3 Deep Bass no Ice Fishing Hole do Ice Sheet.",
    summon: { boat: 1, seafishingrod: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { thermal: 1, cane: 1 },
    tips: ["Ande em volta dele: os golpes não acertam os lados.", "Acerte 5 golpes se ele atacou uma vez, ou 6 se atacou duas."]
  },
  toadstool: {
    spawn: "Corte o Toadstool Cap nas Caves.",
    summon: { axe: 1 }, fight: { darksword: 8, helmet: 8, logsuit: 3, pierogi: 20 }, help: { flute: 1, lantern: 1 },
    tips: ["A Spore Cloud estraga comida e Ham Bats: use Dark Swords e guarde a comida em uma Ice Box perto dali.", "Corte os Sporecaps logo. A Pan Flute faz ele dormir enquanto você corta."]
  },

  /* ================= AVANÇADO ================= */
  ancientguardian: {
    spawn: "Já está na arena do Labyrinth, nas Ruins.",
    fight: { hambat: 1, helmet: 3, logsuit: 3, pierogi: 10 }, help: { lantern: 1, cane: 1 },
    tips: ["Faça-o bater nos pilares e ataque enquanto ele está atordoado.", "As Light Flowers apagam no meio da luta: leve outra luz."],
    plan: [
      "Entre com Lantern ou Miner Hat. As fogueiras são destruídas, e as Light Flowers apagam.",
      "Fique com um pilar entre vocês. Quando ele investir, saia para o lado: ao bater no pilar, ele fica atordoado de 1,5 a 6 segundos.",
      "Bata só enquanto ele estiver atordoado. De perto, ele dá uma cabeçada quase sem aviso.",
      "Abaixo de 60% da vida ele pula em cima de você. Se você desviar, ele fica parado por 3,6 segundos: é a melhor hora de bater.",
      "Saia de perto dos Shadow Tentacles que brotam dele: dão 60 de dano e somem em 30 segundos. Espere sumirem antes de abrir o baú."
    ]
  },
  twinsofterror: {
    spawn: "Corrompa o Terrarium com o Nightmare Fuel e ative à noite.",
    summon: { terrarium: 1, nightmarefuel: 1 }, fight: { hambat: 1, helmet: 6, logsuit: 2, pierogi: 18 }, help: { flute: 1, cane: 1 },
    tips: ["Toque a Pan Flute assim que eles aparecerem: os dois dormem.", "Acorde um só e leve-o para longe, para lutar contra um de cada vez."]
  },
  fuelweaver: {
    spawn: "No Atrium, ponha a chave no Ancient Gateway e dê vida ao Odd Skeleton.",
    summon: { ancientkey: 1, fossil: 8, shadowatrium: 1 }, fight: { hambat: 1, helmet: 5, logsuit: 3, pierogi: 15, weatherpain: 2 },
    help: { lazyexplorer: 1, nightmareamulet: 1, cane: 1 },
    tips: ["Abaixo de 10.000 de vida, mate os Woven Shadows: cada um que ele come cura 400.", "O escudo só cai depois das 6 Unseen Hands, e só dá para acertá-las com a sanidade baixa."],
    plan: [
      "Fique na arena: se você sair ou morrer, ele se desfaz e a luta acaba.",
      "Até 10.000 de vida, bata e recue. A gaiola de ossos prende quem está a até 3 tiles: escape com The Lazy Explorer ou espere ela sumir.",
      "Abaixo de 10.000, pare de bater nele e mate os Woven Shadows primeiro. Eles têm 1 de vida: use o Walking Cane, ou Weather Pain se forem muitos.",
      "Quando o escudo subir, ponha o Nightmare Amulet para ficar insano e quebre as 6 Unseen Hands em volta do portal.",
      "Tire o Amulet e recupere a sanidade logo: abaixo de 40% ele controla você por 3,5 segundos.",
      "Pegue a Ancient Key e o Shadow Thurible do chão. Minutos depois, as Ruins se regeneram."
    ]
  },
  crabking: {
    spawn: "No mar, encaixe as 9 Gems nele.",
    summon: { boat: 1, redgem: 9 }, fight: { hambat: 1, helmet: 4, pierogi: 12, boatpatch: 8 }, help: { anchor: 1 },
    bonus: ["Para liberar o Celestial Champion", { pearlspearl: 1, pinchinwinch: 1 }],
    tips: ["Misture as cores: 5 ou mais gemas iguais deixam a luta bem mais difícil.", "Quando ele se cercar de gelo para se curar, quebre um espinho só: a barreira toda cai."]
  },
  celestialchampion: {
    spawn: "Monte os 3 altares na Lunar Island e construa o Lunar Siphonator.",
    summon: [
      ["Achar os altares", { iridescentgem: 1, astraldetector: 1, pickaxe: 1, boat: 1 }],
      ["Crab King", { pearlspearl: 1, pinchinwinch: 1 }],
      ["Montar na Lunar Island", { sanctum: 2, altarpieces: 3, inactivetribute: 1 }],
      ["Entrar na Moonstorm", { goggles: 1, bugnet: 1 }],
      ["Lunar Siphonator", { scrap: 8, doodad: 2, moongleam: 15, infusedshard: 30, restrainedstatic: 1, celestialorb: 1 }]
    ],
    fight: { hambat: 1, helmet: 8, logsuit: 3, pierogi: 25 }, help: { cane: 1, nightmareamulet: 1 },
    tips: ["São 3 fases seguidas, com 37.000 de vida no total.", "Na 1ª fase, quando ele fincar os pés e brilhar, pare de bater: ele só toma 20% do dano e chama Gestalts."]
  },
  miserytoadstool: {
    spawn: "Exploda o Canary no Toadstool Cap e corte com o Axe.",
    summon: { canary: 1, birdcage: 1, axe: 1 }, fight: { darksword: 15, helmet: 15, logsuit: 5, pierogi: 40 }, help: { flute: 2, lantern: 1 },
    tips: ["São 99.999 de vida: cerca de 1.500 golpes de Dark Sword. Melhor ir em grupo.", "Um jogador corta os Sporecaps enquanto os outros batem nele."]
  },

  /* ================= ENDGAME ================= */
  crystaldeerclops: {
    spawn: "Derrote um Deerclops com uma Lunar Rift ativa.",
    summon: { lunarrift: 1 },
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 8 }, help: { torch: 1, cane: 1 },
    tips: ["Saia do círculo de gelo em volta dele: ele deixa você lento.", "Depois que ele lançar os 2 cristais das costas, ponha fogo nele para atordoá-lo."]
  },
  armoredbearger: {
    spawn: "Derrote um Bearger com uma Lunar Rift ativa.",
    summon: { lunarrift: 1 },
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 10 }, help: { cane: 1 },
    tips: ["Não fique atrás dele: ele cai sentado em cima de você.", "Acerte 2 golpes de dano planar logo depois da sentada para atordoá-lo."]
  },
  possessedvarg: {
    spawn: "Derrote um Varg com uma Lunar Rift ativa.",
    summon: { lunarrift: 1 },
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 6 }, help: { cane: 1 },
    tips: ["Bata com dano planar enquanto ele sopra as chamas frias: isso o atordoa.", "Os Hounds que ele chama voltam como Horror Hounds depois de mortos."]
  },
  celestialrevenant: {
    spawn: "Complete a Hermit Island e entregue 6 Gestalts presos.",
    summon: [
      ["Tirar a Crabby Hermit da ilha", { uninhabitedmap: 1 }],
      ["Completar a ilha e prender 6 Gestalts", { extrapolator: 76, phasmo: 6 }]
    ],
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 10 }, help: { cane: 1 },
    tips: ["Se você parar de bater, ele recupera 200 de vida a cada 2 segundos.", "Quando ele cair, prenda-o logo no Phasmo-Encapsulator, senão ele volta com 2.000 de vida."]
  },
  warbot: {
    spawn: "Prenda o Celestial Revenant e entregue ao Grainy Transmission.",
    summon: { phasmo: 1 }, fight: { bsword: 2, bhelm: 2, barmor: 1, pierogi: 15 }, help: { cane: 1, warbotkit: 1, warbotparts: 3 },
    tips: ["Ele pula 3 vezes no lugar antes de cair em você: saia na hora.", "Abaixo de 9.000 de vida, ande sem parar para fugir do raio, que também cura ele."]
  },
  celestialscion: {
    spawn: "Surge quando o Enlightened W.A.R.B.O.T. é destruído.",
    fight: { bsword: 2, bhelm: 2, barmor: 2, pierogi: 15 }, help: { cane: 1 },
    tips: ["Na Supernova, esconda-se atrás de uma das 3 pernas do W.A.R.B.O.T.", "Não deixe os campos de luz do golpe dele cobrirem as três pernas."]
  },
  blightedbatilisk: {
    spawn: "Leve o Fuelweaver amigável até o Hound Batilisk.",
    summon: [
      ["Começar o Atrium Ritual (uma vez)", { shadowrift: 1, keystone: 1, ancientkey: 1 }],
      ["Corromper o boss", { possessedatrium: 1, fossil: 8, thurible: 1 }]
    ],
    fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 6 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["Abaixo de metade da vida ele se divide em dois.", "Com um King's Staff corrompido você não precisa do Fuelweaver amigável."]
  },
  blightedrockmaster: {
    spawn: "Leve o Fuelweaver amigável até o Rock Master, nas Rocky Plains.",
    summon: [
      ["Começar o Atrium Ritual (uma vez)", { shadowrift: 1, keystone: 1, ancientkey: 1 }],
      ["Corromper o boss", { possessedatrium: 1, fossil: 8, thurible: 1 }]
    ],
    fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 8 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["O golpe dele é comprido e estreito: desvie para o lado, não para trás.", "As investidas vêm em dupla. Abaixo de metade da vida, vêm até 5 seguidas."]
  },
  blightedworm: {
    spawn: "Leve o Fuelweaver amigável até o Great Depths Worm.",
    summon: [
      ["Começar o Atrium Ritual (uma vez)", { shadowrift: 1, keystone: 1, ancientkey: 1 }],
      ["Corromper o boss", { possessedatrium: 1, fossil: 8, thurible: 1 }]
    ],
    fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 10 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["Jogue itens na frente dele para ele parar e comer.", "Se ele engolir você, saem 3 Dread Mites."]
  },
  shroudedqueen: {
    spawn: "Ponha os 3 itens Blighted nos círculos do Ancient Gateway.",
    summon: [
      ["Começar o Atrium Ritual (uma vez)", { shadowrift: 1, keystone: 1, ancientkey: 1 }],
      ["Colocar nos 3 círculos", { larynx: 1, claw: 1, guts: 1 }]
    ],
    fight: { bsword: 2, vcowl: 2, vrobe: 2, pierogi: 20 }, help: { cane: 1 },
    tips: ["O golpe dela lança 3 sombras para a frente: fique ao lado, não de frente.", "Nada de projéteis nas fases em que ela ergue os braços: eles viram Swarming Horrors."]
  },
  umbral: {
    spawn: "Surge logo depois da Shrouded Queen.",
    fight: { bsword: 2, vcowl: 2, vrobe: 2, pierogi: 20 }, help: { cane: 1 },
    tips: ["Ela vem logo depois da Shrouded Queen: guarde cura e armadura.", "Use os segundos em que ela ainda é uma poça para se curar."]
  }
};
