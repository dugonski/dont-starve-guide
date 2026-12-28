/*
 * Como conseguir os itens mais difíceis (Avançado e Endgame).
 * Aparece quando o item é escolhido no quadro "Para invocar" ou "Para lutar".
 *   steps – o caminho, em ordem
 *   bring – itens gastos no caminho { id: quantidade }
 *   more  – [endereço, texto] de outra aba que ajuda
 *   boss  – boss que precisa cair; o app junta o "Como matar" dele (plan em fights.js, ou as tips)
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), dezembro de 2026.
 */
window.GUIDES = {
  /* ================= Sombras ================= */
  shadowrift: {
    boss: "fuelweaver", bring: { dreadstone: 5 },
    steps: [
      "Pegue as Dreadstones com o Nightmare Werepig: cada Cracked Pillar que ele quebra dá 3 ou 4.",
      "Derrote o Ancient Fuelweaver no Atrium. Uma Beckoning Hand aparece perto do Ancient Gateway e espera o tempo que for.",
      "Entregue 5 Dreadstones a ela e confirme. Isso muda o mundo para sempre e só é feito uma vez.",
      "A primeira Shadow Rift abre nas Caves 5 dias depois. Cada uma dura 15 dias, e a próxima vem 5 dias depois que ela fecha."
    ]
  },
  shadowatrium: {
    boss: "shadowpieces",
    steps: [
      "Ache as 3 Marble Sculptures (Knight, Bishop e Rook) e tire a camada de mármore com um Pickaxe.",
      "Procure as 3 Suspicious Marble pelo mapa e encaixe cada uma na sua escultura. São pesadas: você leva uma por vez.",
      "Na noite de Lua Nova, minere uma escultura consertada. As que estiverem a até 15 unidades (quase 4 tiles) quebram junto.",
      "Mate as três. Só a última, no nível 3, solta o Shadow Atrium.",
      "Para conseguir outro, use os Sketches que elas soltam: faça as 3 Chess Pieces na Potter's Wheel e martele na Lua Nova."
    ]
  },
  ancientkey: {
    boss: "ancientguardian",
    steps: [
      "Desça às Caves, ache as Ruins e atravesse o Labyrinth até a arena do Ancient Guardian.",
      "Derrote-o e abra o Large Ornate Chest que aparece: a Ancient Key está dentro.",
      "Não suba com ela: a chave não sai das Caves e fica caída na escada.",
      "Depois da luta contra o Ancient Fuelweaver ela cai no chão. Pegue de volta, porque o ritual usa a mesma chave."
    ]
  },
  fossil: {
    steps: [
      "Nas Caves, minere Spilagmites (sempre dão) e Tall Stalagmites (10% de chance).",
      "Ponha 1 no chão e conserte com os outros 7, como se fosse uma parede.",
      "Tenha um Shadow Atrium por perto ao montar: assim o Odd Skeleton sai sempre certo. Sem ele, a chance é de 60%.",
      "Saiu torto? A forma se decide no 5º fóssil. Martele e receba todos de volta."
    ]
  },
  keystone: {
    steps: [
      "Ligue o Ancient Archive: ponha 1 Iridescent Gem no pedestal vazio do Archive Switch. Sem isso, os Waymarks do Sanctum não funcionam.",
      "De barco, entre no Giant Whirlpool, no mar fundo. O barco é destruído; pegue suas coisas no Ocean Detritus, já dentro do Sanctum.",
      "Vá de sala em sala pelos Sanctum Waymarks (todos os jogadores precisam tocar no mesmo) até achar um Waymark Compass. Ele aponta o caminho da Key Room.",
      "Com o Compass na mão, passe pelos Ancient Guard Posts: até 4 Security Pulses seguem você. Leve os 4 para os Pulse Cradles da Key Room.",
      "As 4 torres acordam. Puxe as Levers para derrubar os Lustrous Weevils, de preferência em cima de uma torre, que fica atordoada por 15 segundos.",
      "Bata em cada Weevil (1.000 de vida) até ele se fechar e empurre-o para um Lustrous Socket em menos de 6 segundos.",
      "Com os 4 encaixados, o Reliquary sobe com a Keystone. Ela também não sai das Caves."
    ]
  },
  possessedatrium: {
    steps: [
      "O primeiro é de graça: com as Shadow Rifts ativas, entregue a Keystone e a Ancient Key à mão do Ancient Gateway. A Charlie solta um.",
      "Para fazer outro, jogue um Shadow Atrium no chão perto de um Ornery Chest (um Ornate Chest que ataca quando você abre).",
      "Ele come o Atrium. Mate-o (950 de vida) e pegue o Possessed Shadow Atrium.",
      "Use em um Odd Skeleton certo, em qualquer lugar das Caves fora do Atrium: sai o Ancient Fuelweaver amigável."
    ]
  },
  thurible: {
    boss: "fuelweaver",
    steps: [
      "Cai do Ancient Fuelweaver, na luta do Atrium. Guarde: é ele que faz o Fuelweaver amigável seguir você.",
      "Segure na mão para guiar o Fuelweaver amigável até o Hound Batilisk, o Rock Master e o Great Depths Worm.",
      "Dura 9 minutos na mão. Desequipe nas paradas."
    ]
  },
  larynx: {
    boss: "blightedbatilisk",
    steps: [
      "Ache a Big Bat Cave, no Tall Stalagmite Terrain das Caves. O Hound Batilisk sai ao entardecer, à noite ou se você chegar perto.",
      "Traga o Ancient Fuelweaver amigável com o Shadow Thurible na mão até ele ser corrompido.",
      "Mate o Blighted Hound Batilisk: a Blighted Larynx cai sempre."
    ]
  },
  claw: {
    boss: "blightedrockmaster",
    steps: [
      "Procure o Rock Master nas Rocky Plains das Caves, junto das Rock Lobsters. Só existe um; outro surge 10 a 20 dias depois que ele morre.",
      "Traga o Ancient Fuelweaver amigável com o Shadow Thurible na mão até ele ser corrompido.",
      "Mate o Blighted Rock Master: a Blighted Claw cai sempre."
    ]
  },
  guts: {
    boss: "blightedworm",
    steps: [
      "Deixe o Ancient Fuelweaver amigável perto de você e espere o próximo Cave Worm Attack. Depois da Keystone, ele sempre vem como Great Depths Worm.",
      "Aproxime os dois, com o Shadow Thurible na mão, até ele ser corrompido.",
      "Mate o Blighted Great Depths Worm: as Blighted Guts caem sempre."
    ]
  },
  kingsstaff: {
    boss: "umbral",
    steps: [
      "Cai da Umbral Abomination, então só ajuda a partir da segunda vez.",
      "Para corromper, encaixe uma Green Gem e use 6 vezes seguidas, ou uma Purple ou Yellow Gem e use 7 vezes. A corrupção cai com o tempo, então não pare no meio.",
      "Corrompido, ele transforma o Hound Batilisk, o Rock Master e o Great Depths Worm sem o Fuelweaver. Recarrega em 30 segundos."
    ]
  },

  /* ================= Lua ================= */
  lunarrift: {
    boss: "celestialchampion", bring: { enlightenedshard: 1 },
    steps: [
      "Derrote o Celestial Champion e pegue o Enlightened Shard que ele solta.",
      "O Wagstaff (Grainy Transmission) aparece ao lado dos restos. Mostre o Shard, depois entregue e confirme. Isso muda o mundo para sempre e só é feito uma vez.",
      "Ele some em 2 minutos. Se você perder a chance, ele volta a aparecer pelo mapa.",
      "A primeira Lunar Rift abre na superfície 5 dias depois. Deerclops, Bearger e Varg só sofrem a mutação se morrerem com uma rift aberta."
    ]
  },
  iridescentgem: {
    steps: [
      "O Archive Switch já tem 2 das 3 gemas. Você só precisa levar uma.",
      "Ache a Moon Stone na superfície e conserte com Moon Rock.",
      "Na Lua Cheia, encaixe um Star Caller's Staff e defenda a pedra por 1 minuto de Hounds e Werepigs. Ele vira um Moon Caller's Staff.",
      "Use um Deconstruction Staff no Moon Caller's Staff para tirar a Iridescent Gem.",
      "O Wilson com Transmute Gems III faz com 1 gema de cada cor."
    ]
  },
  astraldetector: {
    steps: [
      "O Ancient Archive fica depois do Lunar Grotto, nas Caves. Ponha a Iridescent Gem no pedestal vazio do Archive Switch para ligar tudo.",
      "Pegue o Distilled Knowledge na Fountain of Knowledge azul.",
      "Solte-o no meio da Ancient Orchestrina e pise nos 8 círculos na ordem certa. A ordem é aleatória: descubra por tentativa. Cada erro volta 1 passo, ou 2 perto do fim.",
      "Com o blueprint, faça com 1 Moon Rock e 1 Thulecite. São 10 usos; martelar devolve o material."
    ]
  },
  pearlspearl: {
    steps: [
      "Leia uma Message in a Bottle, achada no mar, até ela mostrar a Hermit Island no mapa.",
      "Complete 10 tarefas da Crabby Hermit. A aba Pearl mostra quais escolher e o que levar.",
      "Fale com ela para receber a Pearl's Pearl. Não gaste: ela vai no encaixe central do Crab King."
    ]
  },
  sanctum: {
    steps: [
      "Na superfície do continente, ponha o Astral Detector no chão. Depois de 5 segundos ele aponta para a peça mais próxima.",
      "Ande nessa direção e use de novo. A menos de 1 tile, ele mesmo desenterra a peça.",
      "Repita para a outra: são duas, o Icon e o Ward.",
      "São pesadas. Leve as duas de barco até a Lunar Island."
    ]
  },
  altarpieces: {
    steps: [
      "Na Lunar Island, vá ao Lunar Mine. O Astral Detector também aponta para elas, depois das peças do Sanctum.",
      "Mine as 3 Inviting Formations com um Pickaxe: Base, Orb e Idol.",
      "Ponha em uma Celestial Fissure nesta ordem: Base, Orb, Idol."
    ]
  },
  inactivetribute: {
    boss: "crabking",
    steps: [
      "Encha 8 encaixes do Crab King com gemas e ponha a Pearl's Pearl no encaixe central.",
      "Derrote-o. O tributo cai no mar e afunda.",
      "Puxe com o Pinchin' Winch montado no barco e leve até a Lunar Island."
    ]
  },
  moongleam: {
    steps: [
      "Com a Moonstorm ativa (depois de montar os 3 altares), siga os ícones no mapa e entre nela com Desert Goggles ou Astroggles.",
      "Elas flutuam pelo ar como esporos. Pegue cada uma com a Bug Net."
    ]
  },
  infusedshard: {
    steps: [
      "Dentro da Moonstorm, os raios deixam Charged Glassy Rocks no chão.",
      "Mine com um Pickaxe. Em 1,5 dia eles viram Moon Shard comum: junte os 30 perto da hora de usar, ou guarde em um Bundling Wrap."
    ]
  },
  restrainedstatic: {
    steps: [
      "Entre na Moonstorm com Astroggles: elas mostram na borda da tela onde está o Wagstaff.",
      "Siga-o 4 vezes, até ele aparecer com a máquina.",
      "Defenda a máquina (100 de vida) dos Misshapen Birds e Moonblind Crows.",
      "Quando ele pedir uma ferramenta, entregue uma das 5 que surgem em volta. Só a Winona lê os nomes certos.",
      "No fim ele deixa a Restrained Static, e a Moonstorm muda de lugar."
    ]
  },
  celestialorb: {
    steps: [
      "Fique de olho nos Meteor Showers do Rockyland: um dos meteoros pode ser o Suspicious Boulder, redondo e liso.",
      "Depois do dia 60, ele vem com certeza no próximo Meteor Shower.",
      "Mine com um Pickaxe. O Orb cai no chão quando você sai do jogo ou desce às Caves."
    ]
  },
  uninhabitedmap: {
    steps: [
      "Navegue até a Moon Quay Island e explore-a. As Sea Stacks com tinta amarela indicam que você está perto.",
      "Faça um Map Scroll (1 Feather Pencil e 1 Papyrus) no Cartographer's Desk.",
      "Entregue o Map Scroll ao Wagstaff, na Hermit Island. Ele devolve o Map of Totally Uninhabited Island.",
      "Dê o mapa à Crabby Hermit: ela se muda para a Moon Quay."
    ]
  },
  extrapolator: {
    bring: { cutstone: 19, scrap: 19 },
    steps: [
      "Depois que a Crabby Hermit se mudar, faça no Notional Fabricator da Hermit Island. Cada receita dá 4.",
      "Segure um na mão para ver onde ele encaixa no mar em volta da ilha.",
      "Coloque os 76. O Undisclosed Construct aparece no centro e libera o Phasmo-Encapsulator."
    ]
  },
  phasmo: {
    steps: [
      "Faça no Notional Fabricator, depois de completar a ilha: 1 Thulecite Bug Net e 2 Scrap cada.",
      "Prenda 6: pelo menos 1 Gestalt comum (Lunar Island ou Lunar Grotto) e pelo menos 1 Greater Gestalt ou Grazer (Grazers ficam em volta da Lunar Rift).",
      "Entregue os 6 ao Wagstaff, na Hermit Island: o Celestial Revenant cai do céu.",
      "Na primeira vez, o Wagstaff dá mais um Phasmo-Encapsulator para prender o Celestial Revenant derrotado."
    ]
  },

  /* ================= Equipamento das rifts ================= */
  brightshade: {
    more: ["#rifts", "Ver os mobs e contar os componentes na aba Rifts"],
    steps: [
      "Com uma Lunar Rift na 2ª fase, mine os Ryftstals em volta dela: 1 ou 2 Pure Brilliance cada. A Pick/Axe não escorrega.",
      "Perto de um Lunar Altar montado, faça o Brightsmithy Kit: 5 Moon Rock, 5 Moon Shard e 1 Pure Brilliance.",
      "Na 3ª fase da rift, Gestalts infectam plantas, de preferência as que você plantou, e nascem Deadly Brightshades. Cada uma dá 2 Brightshade Husk.",
      "Ela tem 1.000 de vida e revida quando você bate de perto. Ataque de longe com Blow Darts, ou congele com 6 golpes de Ice Staff."
    ]
  },
  void: {
    more: ["#rifts", "Ver os mobs e contar os componentes na aba Rifts"],
    steps: [
      "Com uma Shadow Rift aberta, mate os Fused Shadelings em volta dela: 2 a 4 Pure Horror cada. Fuja da cauda que sobra, porque ela explode.",
      "Na Ancient Pseudoscience Station, faça o Shadowcraft Plinth Kit: 5 Nightmare Fuel, 2 Dreadstone e 1 Pure Horror.",
      "Procure uma Nightmare Fissure com um Dreadstone Outcrop e chegue perto: aparecem 3 Ink Blights. Cada um dá 2 ou mais Dark Tatters.",
      "Se nada aparecer, são os Rictus, invisíveis. Eles só se revelam com dano em área."
    ]
  }
};
// Mesmo caminho para o conjunto inteiro
["bsword", "bhelm", "barmor"].forEach(function (id) { window.GUIDES[id] = window.GUIDES.brightshade; });
["vcowl", "vrobe"].forEach(function (id) { window.GUIDES[id] = window.GUIDES["void"]; });
