/*
 * Missões da Pearl (Crabby Hermit). Fonte: https://dontstarve.wiki.gg/wiki/Crabby_Hermit
 * Nomes do jogo ficam em inglês; explicações em português.
 * Item: { icon: arquivo em public/img/quest/<icon>.webp, name, qty? }
 * needs: lista de grupos; todos os grupos são necessários ("+") e dentro de um grupo basta uma opção ("ou").
 * tools: itens que ajudam, mas não são exigidos.
 */
export const PEARL = {
  name: "Pearl",
  alias: "Crabby Hermit",
  intro:
    "A Crabby Hermit vive na Hermit Island, no oceano. Cada tarefa feita pela primeira vez sobe 1 nível de amizade (até 10). " +
    "Você não precisa fazer todas: são 17 tarefas e bastam 10, desde que as 3 reformas da Hermit Home estejam entre elas. " +
    "No nível 10 ela entrega a Pearl's Pearl, que é a chave para enfrentar o Crab King.",
  where: "Tarefas valem dentro de ~35 unidades do centro da Hermit Island (45 para Lureplant e salvados).",

  groups: [
    { id: "casa", label: "Hermit Home", desc: "Obrigatórias para ganhar a Pearl's Pearl. Cada reforma vale 1 nível." },
    { id: "ilha", label: "Arrumar a ilha", desc: "Tarefas únicas feitas na própria ilha." },
    { id: "presentes", label: "Presentes", desc: "Entregue para ela. Podem ser refeitas para ganhar Bundle of Thanks." },
    { id: "pesca", label: "Pesca", desc: "Peixes do oceano pesados (heavy). Podem ser repetidas sem espera." }
  ],

  tasks: [
    {
      id: "casa1", group: "casa", title: "Hermit Home – 1ª reforma", icon: "hermithome", once: true,
      needs: [[{ icon: "cookiecutter", name: "Cookie Cutter Shell", qty: 10 }], [{ icon: "boards", name: "Boards", qty: 10 }], [{ icon: "fireflies", name: "Fireflies", qty: 1 }]],
      how: "Entregue os materiais na casa dela."
    },
    {
      id: "casa2", group: "casa", title: "Hermit Home – 2ª reforma", icon: "hermithome", once: true, after: "casa1",
      needs: [[{ icon: "marble", name: "Marble", qty: 10 }], [{ icon: "cutstone", name: "Cut Stone", qty: 5 }], [{ icon: "lightbulb", name: "Light Bulb", qty: 3 }]],
      how: "Disponível depois da 1ª reforma."
    },
    {
      id: "casa3", group: "casa", title: "Hermit Home – 3ª reforma", icon: "homefive", once: true, after: "casa2",
      needs: [[{ icon: "moonrock", name: "Moon Rock", qty: 10 }], [{ icon: "rope", name: "Rope", qty: 5 }], [{ icon: "carpet", name: "Carpeted Flooring", qty: 5 }]],
      how: "Disponível depois da 2ª reforma. Com ela, a casa fica completa."
    },

    {
      id: "cadeira", group: "ilha", title: "Uma cadeira para descansar", icon: "chair", once: true,
      needs: [[{ icon: "chair", name: "Wooden Chair" }]],
      tools: [{ icon: "sawhorse", name: "Sawhorse" }, { icon: "relicchair", name: "Replica Relic Chair" }],
      how: "Construa uma cadeira na ilha e espere ela sentar (no máximo uma vez por dia). A Replica Relic Chair não conta, mas se você construir uma lá ela te dá a planta do Sawhorse, que libera a Wooden Chair.",
      tip: "A receita da Replica Relic Chair sai fácil matando um Resting Horror."
    },
    {
      id: "flores", group: "ilha", title: "Ilha florida", icon: "flower", once: true,
      needs: [[{ icon: "butterfly", name: "Butterfly", qty: 10 }]],
      how: "Plante Butterflies na ilha até haver pelo menos 10 flores. Evil Flowers também contam.",
      tip: "Depois, as flores viram pétalas para uma Pretty Parasol se começar a chover."
    },
    {
      id: "frutas", group: "ilha", title: "Arbustos adubados", icon: "berrybush", once: true,
      needs: [[{ icon: "berrybush", name: "Berry Bush", qty: 8 }, { icon: "juicyberry", name: "Juicy Berry Bush", qty: 8 }], [{ icon: "manure", name: "Manure" }, { icon: "rot", name: "Rot" }]],
      how: "Adube uma planta da ilha com pelo menos 8 Berry Bushes ou Juicy Berry Bushes não secos por lá. Os arbustos que já existem na ilha contam depois de adubados.",
      tip: "Leve uns 8 fertilizantes (Manure, Rot, Guano...)."
    },
    {
      id: "lureplant", group: "ilha", title: "Fora, Lureplant!", icon: "lureplant", once: true, season: "Primavera",
      needs: [[{ icon: "lureplant", name: "Lureplant" }]],
      how: "Mate uma Lureplant perto da ilha. Se a tarefa nunca foi feita, um Meat Bulb aparece na ilha no começo da Primavera. Lureplants plantadas por jogadores não contam."
    },
    {
      id: "salvados", group: "ilha", title: "Limpar o fundo do mar", icon: "winch", once: true,
      needs: [[{ icon: "winch", name: "Pinchin' Winch" }], [{ icon: "boat", name: "Boat" }]],
      how: "Puxe com a Pinchin' Winch todos os Underwater Salvageables ao redor da ilha (até 45 unidades do centro)."
    },
    {
      id: "secar", group: "ilha", title: "Varal cheio", icon: "dryingrack", once: false,
      needs: [[{ icon: "meat", name: "Meat", qty: 6 }, { icon: "fish", name: "Fish", qty: 6 }]],
      tools: [{ icon: "dryingrack", name: "Drying Rack" }],
      how: "Deixe 6 carnes ou peixes secando ao mesmo tempo nos Drying Racks da ilha (os dela e os que você construir lá).",
      repeat: "Repete depois que ela comer 6 Jerky dos varais."
    },

    {
      id: "chuva", group: "presentes", title: "Proteção da chuva", icon: "umbrella", once: false,
      needs: [[{ icon: "parasol", name: "Pretty Parasol" }, { icon: "umbrella", name: "Umbrella" }, { icon: "eyebrella", name: "Eyebrella" }]],
      how: "Dê um deles para ela enquanto estiver chovendo e ela não tiver nenhum.",
      repeat: "Repete quando o item dela acabar a durabilidade.",
      tip: "Chuva no Outono é rara. Dá para forçar com Telelocator Staffs (geralmente 2)."
    },
    {
      id: "neve", group: "presentes", title: "Agasalho na neve", icon: "puffyvest", once: false, season: "Inverno",
      needs: [[{ icon: "breezyvest", name: "Breezy Vest" }, { icon: "puffyvest", name: "Puffy Vest" }, { icon: "dappervest", name: "Dapper Vest" }, { icon: "raincoat", name: "Rain Coat" }, { icon: "hibearnation", name: "Hibearnation Vest" }]],
      how: "Dê uma roupa de corpo com isolamento enquanto estiver nevando e ela não tiver nenhuma. Chapéus (ex.: Winter Hat) não contam.",
      repeat: "Repete quando a roupa dela acabar a durabilidade."
    },
    {
      id: "salada", group: "presentes", title: "Flower Salad", icon: "flowersalad", once: false,
      needs: [[{ icon: "flowersalad", name: "Flower Salad" }]],
      how: "Entregue uma Flower Salad.",
      repeat: "Só uma vez a cada 10 dias."
    },

    {
      id: "peixes", group: "pesca", title: "5 peixes pesados", icon: "guppy", once: false,
      needs: [[{ icon: "guppy", name: "Ocean Fish pesado", qty: 5 }]],
      tools: [{ icon: "heavylure", name: "Heavy Weighted Lure" }, { icon: "pocketscale", name: "Pocket Scale" }, { icon: "fishinbin", name: "Tin Fishin' Bin" }],
      how: "Entregue 5 Ocean Fishes pesados, menos os quatro sazonais. Pesado = pelo menos 70% do caminho entre o peso mínimo e o máximo; ela recusa se não for.",
      tip: "A Heavy Weighted Lure só atrai os pesados do cardume; a Tin Fishin' Bin mantém os peixes frescos até a entrega. Com esta tarefa dá para fechar a amizade já no primeiro Outono."
    },
    {
      id: "fallounder", group: "pesca", title: "Fallounder pesado", icon: "fallounder", once: false, season: "Outono",
      needs: [[{ icon: "fallounder", name: "Fallounder pesado" }]],
      how: "Entregue um Fallounder pesado. Bônus: Advert da Stupefying Lure."
    },
    {
      id: "bloomfin", group: "pesca", title: "Bloomfin Tuna pesado", icon: "bloomfin", once: false, season: "Primavera",
      needs: [[{ icon: "bloomfin", name: "Bloomfin Tuna pesado" }]],
      how: "Entregue um Bloomfin Tuna pesado. Bônus: Advert da Rainy Day Lure."
    },
    {
      id: "sunfish", group: "pesca", title: "Scorching Sunfish pesado", icon: "sunfish", once: false, season: "Verão",
      needs: [[{ icon: "sunfish", name: "Scorching Sunfish pesado" }]],
      how: "Entregue um Scorching Sunfish pesado. Bônus: Advert da Heavy Weighted Lure."
    },
    {
      id: "icebream", group: "pesca", title: "Ice Bream pesado", icon: "icebream", once: false, season: "Inverno",
      needs: [[{ icon: "icebream", name: "Ice Bream pesado" }]],
      how: "Entregue um Ice Bream pesado. Bônus: Advert da Snow Day Lure."
    }
  ],

  // Recompensa ao atingir cada nível de amizade
  levels: [
    { lv: 1, icon: "bottle", text: "Libera a Bottle Exchange (troque Shell Bells e itens com ela)." },
    { lv: 2, icon: "bundle", text: "Bundle of Thanks com 1 Lure sazonal aleatória." },
    { lv: 3, icon: "bottle", text: "Novas receitas na Bottle Exchange." },
    { lv: 4, icon: "bundle", text: "Bundle of Thanks: 3 Shell Bells + 1 Lure sazonal." },
    { lv: 5, icon: "bundle", text: "Bundle of Thanks: 3 Shell Bells + 1 Lure sazonal." },
    { lv: 6, icon: "bottle", text: "Novas receitas na Bottle Exchange." },
    { lv: 7, icon: "bundle", text: "Bundle of Thanks: 3 Shell Bells + 1 Lure sazonal." },
    { lv: 8, icon: "pearl", text: "Ela passa a se chamar Pearl, a casa vira Pearl's Place e ela dança com você." },
    { lv: 9, icon: "bottle", text: "Novas receitas na Bottle Exchange." },
    { lv: 10, icon: "pearlspearl", text: "Pearl's Pearl! (exige as 3 reformas da Hermit Home)." }
  ],
  levelNote: "Cada nível também aumenta em 10% a chance de a Moon Rock de um Meteor ser um Suspicious Boulder. Repetir tarefas dá Bundle of Thanks (3 Shell Bells, + Honey depois da tarefa das flores).",

  // Tudo para fechar a amizade em uma viagem até o começo da Primavera, sem pescar
  trip: {
    desc: "Para fechar tudo em uma viagem até o começo da Primavera sem pescar (casa x3, flores, varal, Lureplant, salvados, chuva, arbustos e cadeira):",
    items: [
      { icon: "cookiecutter", name: "Cookie Cutter Shell", qty: 10 },
      { icon: "boards", name: "Boards", qty: 17 },
      { icon: "fireflies", name: "Fireflies", qty: 1 },
      { icon: "marble", name: "Marble", qty: 10 },
      { icon: "cutstone", name: "Cut Stone", qty: 7 },
      { icon: "lightbulb", name: "Light Bulb", qty: 3 },
      { icon: "moonrock", name: "Moon Rock", qty: 10 },
      { icon: "rope", name: "Rope", qty: 7 },
      { icon: "carpet", name: "Carpeted Flooring", qty: 5 },
      { icon: "bottle", name: "Empty Bottle", qty: 1 },
      { icon: "butterfly", name: "Butterfly", qty: 10 },
      { icon: "berrybush", name: "Berry Bush", qty: 8 },
      { icon: "manure", name: "Fertilizante", qty: 8 },
      { icon: "meat", name: "Meat ou Fish", qty: 6 },
      { icon: "umbrella", name: "Item de chuva", qty: 1 },
      { icon: "flint", name: "Flint", qty: 4 },
      { icon: "relicchair", name: "Receita da Replica Relic Chair", qty: 1 }
    ]
  },

  // Depois do Lunar Rift: Decoração (referência)
  decoration: {
    intro: "Com o Lunar Rift, o Hermit Rehomer leva a Pearl para o continente. Depois do nível 10 de amizade, a Decoração (0–100) do território dela (até 100 tiles em volta da casa) libera construções novas. Recontada a cada 10 segundos.",
    rewards: [
      { pts: 0, icon: "homefive", text: "Reforma nível 5 da Hermit Home (10 Moon Glass, 10 Driftwood Piece, 10 Silk) e depois a receita da Wind Charm." },
      { pts: 10, icon: "lightpost", text: "Pearl's Light Post na Bottle Exchange." },
      { pts: 25, icon: "teashop", text: "Pearl's Tea Shop." },
      { pts: 40, icon: "combriner", text: "Receitas nível 2 da Combriner." },
      { pts: 50, icon: "flowersalad", text: "Pearl's Tea custa 2 ingredientes secos a menos." },
      { pts: 60, icon: "hotspring", text: "Pearl's Hot Spring." },
      { pts: 75, icon: "flowersalad", text: "Pearl's Tea custa mais 2 ingredientes secos a menos." },
      { pts: 90, icon: "largerack", text: "Large Drying Rack." }
    ],
    sources: [
      { icon: "deepbass", text: "16 tipos de peixe diferentes nas Fish Scale-O-Matics", pts: "20" },
      { icon: "teashop", text: "Pearl's Tea Shop", pts: "10" },
      { icon: "hotspring", text: "Pearl's Hot Spring", pts: "10" },
      { icon: "windcharm", text: "Wind Charms na casa (4 ganchos)", pts: "2 cada (até 8)" },
      { icon: "lightpost", text: "Pearl's Light Posts com luz", pts: "1 cada (até 10)" },
      { icon: "chair", text: "Cadeiras", pts: "2 cada (até 8)" },
      { icon: "largerack", text: "Drying Racks / Large Drying Racks", pts: "1 por espaço (até 9)" },
      { icon: "berrybush", text: "Plantas que rebrotam / flores", pts: "0,5 cada (até 10 / 5)" },
      { icon: "homefive", text: "Hermit Home nível 5", pts: "5" }
    ],
    penalties: "Perde pontos com: itens jogados no chão (-0,5 cada pilha), spawners como Pig House (-1), Graves (-3) e qualquer coisa bloqueando os 16 pontos de pesca dela, inclusive Docks e barcos parados (-4)."
  }
};
