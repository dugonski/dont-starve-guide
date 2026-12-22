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
 *   img    – imagem em assets/img/<img>.webp (padrão gear/<id>)
 *
 * FIGHTS: para cada boss, com ids de GEAR ou de window.ITEMS:
 *   summon – o que é preciso para invocar ou alcançar
 *   fight  – arma, armadura e cura
 *   help   – ajuda bastante, mas não é obrigatório (não conta como "falta")
 *   tips   – o que saber durante a luta
 *
 * As quantidades de "fight" são sugestões com folga para 1 jogador de Wilson,
 * estimadas pela vida e pelo dano do boss na Don't Starve Wiki (dezembro de 2026).
 */
window.GEAR = {
  // Armas
  hambat: { name: "Ham Bat", recipe: { pigskin: 1, twigs: 2, meat: 2 }, at: "Alchemy Engine", reuse: true },
  darksword: { name: "Dark Sword", recipe: { nightmarefuel: 5, livinglog: 1 }, at: "Shadow Manipulator" },
  bsword: { name: "Brightshade Sword", recipe: { brilliance: 4, husk: 3 }, at: "Brightsmithy" },
  weatherpain: { name: "Weather Pain", recipe: { downfeather: 10, goathorn: 1, gears: 1 }, at: "Alchemy Engine" },
  // Armaduras
  helmet: { name: "Football Helmet", recipe: { pigskin: 1, rope: 1 }, at: "Alchemy Engine" },
  logsuit: { name: "Log Suit", recipe: { log: 8, rope: 2 }, at: "Science Machine" },
  beehat: { name: "Beekeeper Hat", recipe: { silk: 8, rope: 1 }, at: "Alchemy Engine" },
  bhelm: { name: "Brightshade Helm", recipe: { brilliance: 4, husk: 2 }, at: "Brightsmithy" },
  barmor: { name: "Brightshade Armor", recipe: { brilliance: 4, husk: 4 }, at: "Brightsmithy" },
  vcowl: { name: "Void Cowl", recipe: { horror: 4, tatters: 2 }, at: "Shadowcraft Plinth" },
  vrobe: { name: "Void Robe", recipe: { horror: 4, tatters: 4 }, at: "Shadowcraft Plinth" },
  // Cura
  pierogi: { name: "Pierogi", recipe: { meat: 1, egg: 1, veggie: 1, twigs: 1 }, at: "Crock Pot" },
  // Apoio
  thermal: { name: "Thermal Stone", recipe: { rocks: 10, pickaxe: 1, flint: 3 }, at: "Alchemy Engine", reuse: true },
  cane: { name: "Walking Cane", recipe: { tusk: 1, gold: 2, twigs: 4 }, at: "Alchemy Engine", reuse: true },
  flute: { name: "Pan Flute", recipe: { reeds: 5, mandrake: 1, rope: 1 }, at: "Prestihatitator", reuse: true },
  lazyexplorer: { name: "The Lazy Explorer", recipe: { nightmarefuel: 2, cane: 1, orangegem: 2 }, at: "Ancient Pseudoscience Station", reuse: true },
  nightmareamulet: { name: "Nightmare Amulet", recipe: { gold: 6, nightmarefuel: 4, purplegem: 2 }, at: "Shadow Manipulator", reuse: true },
  lantern: { name: "Lantern", recipe: { lightbulb: 2, twigs: 3, rope: 2 }, at: "Alchemy Engine", reuse: true },
  umbrella: { name: "Umbrella", recipe: { twigs: 6, pigskin: 1, silk: 2 }, at: "Science Machine", reuse: true },
  goggles: { name: "Desert Goggles", recipe: { fashiongoggles: 1, pigskin: 1 }, at: "seu inventário, com o blueprint pescado no Oasis", reuse: true },
  torch: { name: "Torch", recipe: { cutgrass: 2, twigs: 2 }, at: "seu inventário" },
  wall: { name: "Stone Wall", recipe: { cutstone: 2 }, makes: 6, at: "Alchemy Engine" },
  waterballoon: { name: "Water Balloon", recipe: { mosquitosack: 2, ice: 1 }, makes: 4, at: "Science Machine" },
  pinecone: { name: "Pine Cone", from: "Cai dos Evergreens médios e grandes quando você corta." },
  anchor: { name: "Anchor Kit", recipe: { boards: 2, rope: 3, cutstone: 3 }, at: "Think Tank", reuse: true },
  boatpatch: { name: "Boat Patch", recipe: { log: 2, stinger: 1 }, at: "seu inventário" },

  // Materiais
  pigskin: { name: "Pig Skin" }, twigs: { name: "Twigs" }, meat: { name: "Meat", img: "quest/meat" },
  rope: { name: "Rope", img: "quest/rope" }, log: { name: "Log" }, egg: { name: "Egg" }, veggie: { name: "Vegetable" },
  rocks: { name: "Rocks" }, flint: { name: "Flint", img: "quest/flint" }, gold: { name: "Gold Nugget" }, tusk: { name: "Walrus Tusk" },
  silk: { name: "Silk" }, reeds: { name: "Cut Reeds" }, mandrake: { name: "Mandrake" }, livinglog: { name: "Living Log" },
  downfeather: { name: "Down Feather" }, goathorn: { name: "Volt Goat Horn" }, gears: { name: "Gears" },
  orangegem: { name: "Orange Gem" }, purplegem: { name: "Purple Gem" }, lightbulb: { name: "Light Bulb", img: "quest/lightbulb" },
  fashiongoggles: { name: "Fashion Goggles" }, cutgrass: { name: "Cut Grass" }, cutstone: { name: "Cut Stone", img: "quest/cutstone" },
  boards: { name: "Boards", img: "quest/boards" }, stinger: { name: "Stinger" }, mosquitosack: { name: "Mosquito Sack" }, ice: { name: "Ice" },
  brilliance: { name: "Pure Brilliance" }, husk: { name: "Brightshade Husk" }, horror: { name: "Pure Horror" }, tatters: { name: "Dark Tatters" }
};

window.FIGHTS = {
  /* ================= COMEÇO ================= */
  treeguard: {
    summon: { axe: 1 }, fight: { hambat: 1, helmet: 1, pierogi: 3 }, help: { pinecone: 5 },
    tips: ["Ele é lento: desvie do golpe e acerte 3 ou 4 vezes.", "Para desistir da luta, plante Pine Cones bem perto dele."]
  },
  spiderqueen: {
    fight: { hambat: 1, helmet: 2, pierogi: 4 }, help: { logsuit: 1 },
    tips: ["Mate as aranhas que ela solta antes de voltar a bater nela.", "Ficar perto dela zera a sanidade em uns 30 segundos."]
  },
  deerclops: {
    fight: { hambat: 1, helmet: 2, pierogi: 6, thermal: 1 }, help: { logsuit: 1, cane: 1 },
    tips: ["Ele ataca a cada 4 segundos: saia de perto quando ele erguer os braços.", "Dois golpes seguidos congelam você. Esquente-se depois do primeiro."]
  },
  moosegoose: {
    fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { logsuit: 1, umbrella: 1 },
    tips: ["Dá para acertar 3 golpes entre os ataques.", "A cada 3 ataques ela grita e derruba sua arma: desequipe antes ou afaste-se."]
  },
  antlion: {
    summon: { thermal: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { goggles: 1 },
    tips: ["Entregue uma Thermal Stone fria ou quente para ele virar boss.", "Ele não anda. Saia de cima das Sand Spikes; os Sand Castles em volta somem em uns 15 segundos."]
  },
  bearger: {
    fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { logsuit: 1, cane: 1 },
    tips: ["Cada golpe dele derruba o que está na sua mão: pegue a arma de volta.", "Não fuja no meio do ataque, porque ele corre atrás e bate no chão."]
  },
  lordfruitflies: {
    fight: { hambat: 1, helmet: 1, pierogi: 2 },
    tips: ["Dá só 25 de dano, mas é rápido e chama Fruit Flies.", "As Fruit Flies têm 100 de vida: 2 golpes de Ham Bat em cada."]
  },

  /* ================= MEIO DE JOGO ================= */
  klaus: {
    summon: { deerantler: 1 }, fight: { hambat: 1, helmet: 4, logsuit: 1, pierogi: 12, thermal: 1 }, help: { cane: 1, flute: 1 },
    tips: ["Dá para acertar 3 golpes entre os ataques, ou 4 com o Walking Cane.", "Não mate os Gem Deer: ele fica enfurecido, com 2,7x mais vida e dano."]
  },
  eyeofterror: {
    summon: { terrarium: 1 }, fight: { hambat: 1, helmet: 2, pierogi: 6 }, help: { cane: 1 },
    tips: ["Quebre os Eggs of Terror antes que virem Suspicious Peepers.", "Abaixo de 3.250 de vida ele investe de 3 a 5 vezes seguidas."]
  },
  malbatross: {
    summon: { boat: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8, boatpatch: 4 }, help: { anchor: 1, flute: 1, seafishingrod: 1 },
    tips: ["Acerte 5 ou 6 golpes e corra para o outro lado do barco.", "Use um barco ancorado e sem Mast: ele destrói os mastros."]
  },
  shadowpieces: {
    summon: { suspiciousmarble: 3, pickaxe: 1 }, fight: { hambat: 1, helmet: 5, logsuit: 2, pierogi: 14 }, help: { cane: 1, lantern: 1, hammer: 1 },
    tips: ["Cada peça que morre deixa as outras mais fortes. No nível 3 não dá para desviar sem bônus de velocidade.", "O Rook aparece atrás de você, e o Bishop vira um enxame em volta de você."]
  },
  reanimatedskeleton: {
    summon: { fossil: 8, shadowatrium: 1 }, fight: { hambat: 1, helmet: 2, pierogi: 6 }, help: { lantern: 1, logsuit: 1 },
    tips: ["Ele bate com a própria cabeça a cada 4 segundos, só na direção do alvo.", "Com pouca vida, ele prende você em uma cerca de ossos por alguns segundos."]
  },
  nightmarewerepig: {
    summon: { pickaxe: 1, pickaxe_axe: 1 }, fight: { hambat: 1, helmet: 4, pierogi: 12 }, help: { cane: 1, nightmareamulet: 1, lantern: 1 },
    tips: ["Para o salto, corra na diagonal em direção a ele. Depois de 3 erros ele cansa e abre a guarda.", "No começo, mate as Parasitic Shadelings. Só dá para acertá-las com a sanidade baixa."]
  },
  scrappywerepig: {
    fight: { hambat: 1, helmet: 4, logsuit: 1, pierogi: 12 }, help: { cane: 1 },
    tips: ["Cada ferramenta que ele pega quebra depois de 3 usos.", "Faça-o acertar Junk Piles e Fences para quebrar as armas mais rápido."]
  },
  greatdepthsworm: {
    fight: { hambat: 1, helmet: 2, pierogi: 8 }, help: { lantern: 1, cane: 1 },
    tips: ["Jogue itens na frente dele: ele para para comer e você bate.", "Ser engolido tira bastante vida, mas não mata."]
  },
  dragonfly: {
    fight: { hambat: 1, helmet: 6, logsuit: 2, pierogi: 20, wall: 20 }, help: { flute: 1, waterballoon: 5, cane: 1 },
    tips: ["Cerque com Stone Walls as poças de magma para segurar as Lavae.", "Enfurecida, ela dá dano em dobro: use a Pan Flute ou 5 Water Balloons."]
  },
  beequeen: {
    summon: { hammer: 1 }, fight: { hambat: 1, beehat: 5, logsuit: 3, pierogi: 20 }, help: { flute: 2, cane: 1 },
    tips: ["O Beekeeper Hat segura o dano dela e das Grumble Bees.", "Quando ela gritar e as abelhas acelerarem, toque a Pan Flute."]
  },
  frostjaw: {
    summon: { boat: 1, seafishingrod: 1 }, fight: { hambat: 1, helmet: 3, pierogi: 8 }, help: { thermal: 1, cane: 1 },
    tips: ["Ande em volta dele: os golpes não acertam os lados.", "Acerte 5 golpes se ele atacou uma vez, ou 6 se atacou duas."]
  },
  toadstool: {
    summon: { axe: 1 }, fight: { darksword: 8, helmet: 8, logsuit: 3, pierogi: 20 }, help: { flute: 1, lantern: 1 },
    tips: ["A Spore Cloud estraga comida e Ham Bats: use Dark Swords e guarde a comida em uma Ice Box perto dali.", "Corte os Sporecaps logo. A Pan Flute faz ele dormir enquanto você corta."]
  },

  /* ================= AVANÇADO ================= */
  ancientguardian: {
    fight: { hambat: 1, helmet: 3, logsuit: 3, pierogi: 10 }, help: { lantern: 1, cane: 1 },
    tips: ["Faça-o bater nos pilares e ataque enquanto ele está atordoado.", "As Light Flowers apagam no meio da luta: leve outra luz."]
  },
  twinsofterror: {
    summon: { terrarium: 1, nightmarefuel: 1 }, fight: { hambat: 1, helmet: 6, logsuit: 2, pierogi: 18 }, help: { flute: 1, cane: 1 },
    tips: ["Toque a Pan Flute assim que eles aparecerem: os dois dormem.", "Acorde um só e leve-o para longe, para lutar contra um de cada vez."]
  },
  fuelweaver: {
    summon: { ancientkey: 1, fossil: 8, shadowatrium: 1 }, fight: { hambat: 1, helmet: 5, logsuit: 3, pierogi: 15, weatherpain: 2 },
    help: { lazyexplorer: 1, nightmareamulet: 1, cane: 1 },
    tips: ["Abaixo de 10.000 de vida, mate os Woven Shadows: cada um que ele come cura 400.", "O escudo só cai depois das 6 Unseen Hands, e só dá para acertá-las com a sanidade baixa."]
  },
  crabking: {
    summon: { boat: 1, redgem: 9 }, fight: { hambat: 1, helmet: 4, pierogi: 12, boatpatch: 8 }, help: { anchor: 1, pearlspearl: 1, pinchinwinch: 1 },
    tips: ["Misture as cores: 5 ou mais gemas iguais deixam a luta bem mais difícil.", "Quando ele se cercar de gelo para se curar, quebre um espinho só: a barreira toda cai."]
  },
  celestialchampion: {
    summon: { iridescentgem: 1, astraldetector: 1, altarpieces: 3, inactivetribute: 1, sanctum: 2, restrainedstatic: 1, scrap: 8, moongleam: 15, moonshard: 30, celestialorb: 1, doodad: 2 },
    fight: { hambat: 1, helmet: 8, logsuit: 3, pierogi: 25 }, help: { cane: 1, nightmareamulet: 1, pinchinwinch: 1 },
    tips: ["São 3 fases seguidas, com 37.000 de vida no total.", "Na 1ª fase, quando ele fincar os pés e brilhar, pare de bater: ele só toma 20% do dano e chama Gestalts."]
  },
  miserytoadstool: {
    summon: { canary: 1, birdcage: 1, axe: 1 }, fight: { darksword: 15, helmet: 15, logsuit: 5, pierogi: 40 }, help: { flute: 2, lantern: 1 },
    tips: ["São 99.999 de vida: cerca de 1.500 golpes de Dark Sword. Melhor ir em grupo.", "Um jogador corta os Sporecaps enquanto os outros batem nele."]
  },

  /* ================= ENDGAME ================= */
  crystaldeerclops: {
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 8 }, help: { torch: 1, cane: 1 },
    tips: ["Saia do círculo de gelo em volta dele: ele deixa você lento.", "Depois que ele lançar os 2 cristais das costas, ponha fogo nele para atordoá-lo."]
  },
  armoredbearger: {
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 10 }, help: { cane: 1 },
    tips: ["Não fique atrás dele: ele cai sentado em cima de você.", "Acerte 2 golpes de dano planar logo depois da sentada para atordoá-lo."]
  },
  possessedvarg: {
    fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 6 }, help: { cane: 1 },
    tips: ["Bata com dano planar enquanto ele sopra as chamas frias: isso o atordoa.", "Os Hounds que ele chama voltam como Horror Hounds depois de mortos."]
  },
  celestialrevenant: {
    summon: { extrapolator: 76, phasmo: 6 }, fight: { bsword: 1, bhelm: 1, barmor: 1, pierogi: 10 }, help: { cane: 1 },
    tips: ["Se você parar de bater, ele recupera 200 de vida a cada 2 segundos.", "Quando ele cair, prenda-o logo no Phasmo-Encapsulator, senão ele volta com 2.000 de vida."]
  },
  warbot: {
    summon: { phasmo: 1 }, fight: { bsword: 2, bhelm: 2, barmor: 1, pierogi: 15 }, help: { cane: 1, warbotkit: 1, warbotparts: 3 },
    tips: ["Ele pula 3 vezes no lugar antes de cair em você: saia na hora.", "Abaixo de 9.000 de vida, ande sem parar para fugir do raio, que também cura ele."]
  },
  celestialscion: {
    fight: { bsword: 2, bhelm: 2, barmor: 2, pierogi: 15 }, help: { cane: 1 },
    tips: ["Na Supernova, esconda-se atrás de uma das 3 pernas do W.A.R.B.O.T.", "Não deixe os campos de luz do golpe dele cobrirem as três pernas."]
  },
  blightedbatilisk: {
    summon: { possessedatrium: 1, fossil: 8 }, fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 6 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["Abaixo de metade da vida ele se divide em dois.", "Com um King's Staff corrompido você não precisa do Fuelweaver amigável."]
  },
  blightedrockmaster: {
    summon: { possessedatrium: 1, fossil: 8 }, fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 8 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["O golpe dele é comprido e estreito: desvie para o lado, não para trás.", "As investidas vêm em dupla. Abaixo de metade da vida, vêm até 5 seguidas."]
  },
  blightedworm: {
    summon: { possessedatrium: 1, fossil: 8 }, fight: { bsword: 1, vcowl: 1, vrobe: 1, pierogi: 10 }, help: { kingsstaff: 1, lantern: 1 },
    tips: ["Jogue itens na frente dele para ele parar e comer.", "Se ele engolir você, saem 3 Dread Mites."]
  },
  shroudedqueen: {
    summon: { dreadstone: 5, keystone: 1, ancientkey: 1, larynx: 1, claw: 1, guts: 1 }, fight: { bsword: 2, vcowl: 2, vrobe: 2, pierogi: 20 }, help: { cane: 1 },
    tips: ["O golpe dela lança 3 sombras para a frente: fique ao lado, não de frente.", "Nada de projéteis nas fases em que ela ergue os braços: eles viram Swarming Horrors."]
  },
  umbral: {
    fight: { bsword: 2, vcowl: 2, vrobe: 2, pierogi: 20 }, help: { cane: 1 },
    tips: ["Ela vem logo depois da Shrouded Queen: guarde cura e armadura.", "Use os segundos em que ela ainda é uma poça para se curar."]
  }
};
