/*
 * Dados dos bosses de Don't Starve Together.
 * Cada boss:
 *   id, name (inglês), ptName (nome em português), category, icon,
 *   where (onde encontrar), when (estação / condição de tempo),
 *   summary, requirements (itens / condições), steps (passo a passo),
 *   respawn, drops, tip
 */
window.CATEGORIES = [
  { id: "all",      label: "Todos" },
  { id: "seasonal", label: "Sazonais" },
  { id: "giant",    label: "Gigantes" },
  { id: "caves",    label: "Cavernas & Ruínas" },
  { id: "shadow",   label: "Sombras" },
  { id: "ocean",    label: "Oceano" },
  { id: "lunar",    label: "Lunares" }
];

window.BOSSES = [
  /* ---------------- SAZONAIS ---------------- */
  {
    id: "deerclops",
    name: "Deerclops",
    ptName: "Cervíclope",
    category: "seasonal",
    icon: "winter",
    where: "Superfície – aparece perto de um jogador",
    when: "Inverno",
    summary: "Gigante de um olho só que surge no inverno para destruir sua base e congelar tudo ao redor.",
    requirements: [
      "Estar no mundo da superfície durante o Inverno",
      "Nenhum item é necessário – ele vem sozinho"
    ],
    steps: [
      "Sobreviva até o Inverno.",
      "Fique atento aos rugidos e passos distantes: são o aviso de que ele está chegando.",
      "Ele nasce perto de um jogador aleatório na superfície e anda até a base.",
      "Leve-o para longe das suas estruturas antes de lutar."
    ],
    respawn: "Uma vez a cada Inverno",
    drops: ["Olho de Cervíclope (Deerclops Eyeball)", "Carne x8"],
    tip: "Entrar nas cavernas faz com que ele vá atrás de outro jogador – ou desapareça se ninguém estiver na superfície."
  },
  {
    id: "moosegoose",
    name: "Moose/Goose",
    ptName: "Ganso-Alce",
    category: "seasonal",
    icon: "spring",
    where: "Superfície – Ninho do Ganso-Alce",
    when: "Primavera",
    summary: "Mãe furiosa que bota um ovo gigante e protege seus filhotes (Moslings) a qualquer custo.",
    requirements: [
      "Primavera",
      "Encontrar um Ninho de Ganso-Alce (montinho de gravetos e capim, geralmente em pastagens)"
    ],
    steps: [
      "No início da Primavera, ela pousa em um dos ninhos do mapa e bota um ovo.",
      "Chegue perto do ninho ou mexa no ovo para provocá-la.",
      "Se o ovo chocar, os Moslings nascem e ela sai voando quando eles crescem."
    ],
    respawn: "Toda Primavera",
    drops: ["Penas de Pluma (Down Feather)", "Carne x6", "Bico/Roupas com penas (variam)"],
    tip: "Os Moslings ficam agressivos e giram como tornados – derrote a mãe antes do ovo chocar."
  },
  {
    id: "antlion",
    name: "Antlion",
    ptName: "Formiga-Leão",
    category: "seasonal",
    icon: "summer",
    where: "Superfície – Oásis no Deserto",
    when: "Verão",
    summary: "Criatura enterrada no Oásis que causa buracos de areia pelo mapa se não receber oferendas.",
    requirements: [
      "Verão",
      "Encontrar o Oásis do Deserto (o lago ali seca no verão)"
    ],
    steps: [
      "No Verão, a Formiga-Leão aparece no Oásis.",
      "Você pode dar itens para acalmá-la (ela devolve recompensas) ou atacá-la para iniciar a luta.",
      "Se ignorada, ela causa afundamentos (sinkholes) perto dos jogadores."
    ],
    respawn: "Todo Verão",
    drops: ["Pedra do Deserto (Desert Stone)", "Carne", "Planta de projeto aleatória"],
    tip: "Óculos de deserto ajudam a enxergar durante as tempestades de areia de verão."
  },
  {
    id: "bearger",
    name: "Bearger",
    ptName: "Urso-Texugo",
    category: "seasonal",
    icon: "autumn",
    where: "Superfície – aparece perto de um jogador",
    when: "Outono",
    summary: "Urso gigante e faminto que come tudo que encontra pelo caminho, inclusive colmeias e baús.",
    requirements: [
      "Outono",
      "Estar na superfície (ele surge perto de um jogador)"
    ],
    steps: [
      "Passe pelos primeiros dias do Outono na superfície.",
      "Ouça os rosnados e o som de passos pesados: ele está vindo.",
      "Ele é atraído por comida, colmeias e baús com comida."
    ],
    respawn: "Todo Outono",
    drops: ["Pele Grossa (Thick Fur)", "Carne x8"],
    tip: "A Pele Grossa é usada para o Hibearnation Vest e o Insulated Pack."
  },
  {
    id: "klaus",
    name: "Klaus",
    ptName: "Klaus",
    category: "seasonal",
    icon: "winter",
    where: "Superfície – Esconderijo de Saque (Loot Stash)",
    when: "Inverno",
    summary: "Ser acorrentado que guarda um saco de tesouros, acompanhado de veados com gemas.",
    requirements: [
      "Inverno (o Loot Stash surge 1–3 dias após o início do Inverno, ou no dia 1 durante o evento Winter's Feast)",
      "Uma Galhada de Veado (Deer Antler) dos Veados Sem Olhos (No-Eyed Deer)"
    ],
    steps: [
      "Encontre o Loot Stash (um saco grande pelo mapa) no Inverno.",
      "Use a Galhada de Veado nele.",
      "A galhada se quebra e Klaus aparece com dois Veados com Gemas.",
      "Derrote Klaus; ele derruba a Galhada de Cervo (Stag Antler), a chave verdadeira.",
      "Use a Stag Antler no Loot Stash para pegar o saque."
    ],
    respawn: "Todo Inverno",
    drops: ["Galhada de Cervo (Stag Antler)", "Carvão", "Carne de Monstro", "Saque: 4 Pacotes de Suprimentos"],
    tip: "Matar os veados ou afastá-los de Klaus deixa ele mais forte (Enraged). Mantenha os veados por perto."
  },

  /* ---------------- GIGANTES ---------------- */
  {
    id: "dragonfly",
    name: "Dragonfly",
    ptName: "Libélula Dragão",
    category: "giant",
    icon: "fire",
    where: "Superfície – Arena da Libélula (deserto com lava)",
    when: "Qualquer estação",
    summary: "Libélula flamejante cercada por poças de lava (Lavae) em sua arena no deserto.",
    requirements: [
      "Encontrar a Arena da Libélula (piso de escamas com poças de lava)",
      "Nada para sumonar – ela já está dormindo lá"
    ],
    steps: [
      "Vá até a arena.",
      "Aproxime-se ou ataque para acordá-la.",
      "Ela fica enfurecida (Enraged) após um tempo e invoca Lavae das poças."
    ],
    respawn: "20 dias após ser derrotada",
    drops: ["Escamas (Scales)", "Gemas variadas", "Projeto do Baú/Fornalha de escamas", "Carne"],
    tip: "Paredes ao redor das poças de lava impedem as Lavae de escapar e queimar sua base."
  },
  {
    id: "beequeen",
    name: "Bee Queen",
    ptName: "Abelha Rainha",
    category: "giant",
    icon: "bee",
    where: "Superfície – Colmeia Gigante (Gigantic Beehive)",
    when: "Qualquer estação (a colmeia hiberna no inverno)",
    summary: "A rainha das abelhas dorme dentro de uma colmeia enorme e sai furiosa com suas guardas.",
    requirements: [
      "Encontrar a Colmeia Gigante (cercada por piso de mel)",
      "A colmeia precisa estar no tamanho máximo (cresce com o tempo)",
      "Martelo (para quebrar) ou coletar o mel dela"
    ],
    steps: [
      "Espere a colmeia gigante crescer até o tamanho máximo.",
      "Colete o mel ou martele a colmeia.",
      "A Abelha Rainha sai junto com as Abelhas Guardas."
    ],
    respawn: "A colmeia regenera após alguns dias",
    drops: ["Geleia Real (Royal Jelly)", "Coroa Real (Bee Queen Crown)", "Mel / Favos", "Projeto de Embrulho (Bundling Wrap)"],
    tip: "Ficar perto dela reduz sanidade. Leve itens de sanidade."
  },
  {
    id: "lordfruitflies",
    name: "Lord of the Fruit Flies",
    ptName: "Senhor das Moscas-das-Frutas",
    category: "giant",
    icon: "farm",
    where: "Superfície – sua horta (Farm Plots)",
    when: "Qualquer estação",
    summary: "Mosca gigante que aparece para estragar as plantações e invocar moscas menores.",
    requirements: [
      "Ter uma horta com plantas (sistema de cultivo novo)",
      "Plantas crescidas ou podres aceleram o surgimento"
    ],
    steps: [
      "Cultive bastante na horta.",
      "Cada planta que apodrece adianta o timer em meio dia.",
      "Ele aparece sobre a plantação e começa a destruí-la."
    ],
    respawn: "Não aparece se já existir outro no mundo",
    drops: ["Mosca-das-Frutas Amigável (Friendly Fruit Fly Fruit)", "Sementes"],
    tip: "A Mosca Amigável que ele derruba cuida das suas plantas sozinha."
  },
  {
    id: "eyeofterror",
    name: "Eye of Terror",
    ptName: "Olho do Terror",
    category: "giant",
    icon: "eye",
    where: "Superfície – Terrário (Terrarium)",
    when: "À noite (ou a partir do entardecer em versões recentes)",
    summary: "Um olho gigante vindo de outro mundo que investe contra você e invoca Espiões Suspeitos.",
    requirements: [
      "Encontrar o Terrário no mundo",
      "Ativá-lo durante a noite"
    ],
    steps: [
      "Encontre o Terrário (um pequeno vidro com uma planta).",
      "À noite, interaja com ele para ativá-lo.",
      "O Olho do Terror desce do céu e a luta começa."
    ],
    respawn: "O Terrário fica dormente por ~15 dias após a vitória",
    drops: ["Leite Leitoso (Milky Whites)", "Carne de Monstro"],
    tip: "Se você colocar 1 Combustível de Pesadelo no Terrário antes de ativar, surgem os Gêmeos do Terror."
  },
  {
    id: "twinsofterror",
    name: "Twins of Terror",
    ptName: "Gêmeos do Terror",
    category: "giant",
    icon: "eye",
    where: "Superfície – Terrário (Terrarium)",
    when: "À noite",
    summary: "Versão difícil do Olho do Terror: dois olhos mecânicos, Retinazor e Spazmatism.",
    requirements: [
      "Terrário",
      "1 Combustível de Pesadelo (Nightmare Fuel)",
      "Ser noite"
    ],
    steps: [
      "Coloque 1 Combustível de Pesadelo no Terrário.",
      "Ative o Terrário à noite.",
      "Retinazor e Spazmatism aparecem juntos."
    ],
    respawn: "O Terrário fica dormente após a vitória",
    drops: ["Engrenagens", "Leite Leitoso", "Componentes mecânicos"],
    tip: "Cada um tem muita vida e causa o dobro de dano. Vá bem equipado."
  },

  /* ---------------- CAVERNAS & RUÍNAS ---------------- */
  {
    id: "toadstool",
    name: "Toadstool",
    ptName: "Sapo-Cogumelo",
    category: "caves",
    icon: "mushroom",
    where: "Cavernas – Chapéu de Toadstool (Toadstool Cap) em um buraco de cogumelo",
    when: "Qualquer estação",
    summary: "Sapo gigante tóxico que cria cogumelos explosivos e esporos ao seu redor.",
    requirements: [
      "Encontrar o Chapéu de Toadstool nas Cavernas",
      "Um machado"
    ],
    steps: [
      "Procure um cogumelo grande e solitário em um buraco nas Cavernas.",
      "Corte-o com o machado.",
      "O Toadstool surge do buraco. Ele foge depois de um tempo se não for derrotado."
    ],
    respawn: "Um novo chapéu surge em um buraco aleatório após 20 dias",
    drops: ["Pele de Cogumelo (Shroom Skin)", "Esporos e cogumelos", "Projetos de cogumelos decorativos"],
    tip: "Destrua os Sporecaps rapidamente: eles deixam o Toadstool mais forte."
  },
  {
    id: "miserytoadstool",
    name: "Misery Toadstool",
    ptName: "Sapo-Cogumelo da Miséria",
    category: "caves",
    icon: "mushroom",
    where: "Cavernas – Chapéu de Toadstool",
    when: "Qualquer estação",
    summary: "Versão mais forte do Toadstool, com mais vida, ataque e defesa.",
    requirements: [
      "Chapéu de Toadstool",
      "Um Canário Volátil (Volatile Canary)",
      "Um machado"
    ],
    steps: [
      "Deixe o Canário Volátil explodir perto do Chapéu de Toadstool.",
      "O chapéu vira um Chapéu de Toadstool da Miséria.",
      "Corte-o com o machado para sumonar o boss."
    ],
    respawn: "Igual ao Toadstool",
    drops: ["Pele de Cogumelo", "Mais itens que o Toadstool normal"],
    tip: "É uma das lutas mais difíceis do jogo – leve armadura e muita cura."
  },
  {
    id: "ancientguardian",
    name: "Ancient Guardian",
    ptName: "Guardião Ancestral",
    category: "caves",
    icon: "ruins",
    where: "Ruínas – centro do Labirinto (Ruins)",
    when: "Qualquer estação",
    summary: "Um minotauro mecânico que protege o coração das Ruínas e investe contra os pilares.",
    requirements: [
      "Chegar às Ruínas, no fundo das Cavernas",
      "Atravessar o Labirinto até a arena com pilares"
    ],
    steps: [
      "Desça às Cavernas e encontre a entrada das Ruínas.",
      "Siga até o Labirinto e a arena central.",
      "Aproxime-se – o Guardião já está lá esperando."
    ],
    respawn: "20 dias",
    drops: ["Chave Ancestral (Ancient Key)", "Chifre do Guardião (Guardian's Horn)", "Gemas", "Carne"],
    tip: "Faça-o investir contra os pilares: ele fica atordoado e você ganha tempo para atacar."
  },
  {
    id: "nightmarewerepig",
    name: "Nightmare Werepig",
    ptName: "Porco-Lobisomem do Pesadelo",
    category: "caves",
    icon: "chain",
    where: "Cavernas – Bioma de Lama (Mud Biome)",
    when: "Qualquer estação",
    summary: "Um porco gigante acorrentado por pilares, enlouquecido pelas sombras.",
    requirements: [
      "Encontrar os 3 Pilares Rachados (Cracked Pillars) no Bioma de Lama (aparecem 2 dias após criar o mundo)",
      "Uma picareta"
    ],
    steps: [
      "Vá até o Bioma de Lama nas Cavernas e ache o porco acorrentado.",
      "Minere os pilares até que eles comecem a tremer.",
      "Quando os 3 pilares estiverem vibrando ao mesmo tempo, ele se liberta e a luta começa."
    ],
    respawn: "Alterna com o Scrappy Werepig (~10 dias)",
    drops: ["Combustível de Pesadelo", "Pedra Dread (Dreadstone)", "Projetos de equipamento"],
    tip: "Ele pode ficar exausto durante a luta – aproveite para causar dano."
  },
  {
    id: "scrappywerepig",
    name: "Scrappy Werepig",
    ptName: "Porco-Lobisomem Sucateiro",
    category: "caves",
    icon: "junk",
    where: "Superfície – Ferro-Velho (Junk Yard), na Pilha de Sucata Instável",
    when: "Qualquer estação",
    summary: "Depois de derrotado, o Porco-Lobisomem volta à superfície armado com sucata.",
    requirements: [
      "Ter derrotado o Nightmare Werepig",
      "Esperar ~10 dias",
      "Encontrar o Ferro-Velho (geralmente em uma floresta)"
    ],
    steps: [
      "Derrote o Nightmare Werepig nas Cavernas.",
      "Espere cerca de 10 dias.",
      "Vasculhe a Pilha de Sucata Instável (Teetering Junk Pile) no Ferro-Velho.",
      "A cabeça dele surge do lixo; provoque-o para lutar."
    ],
    respawn: "Alterna com o Nightmare Werepig",
    drops: ["Sucata (Scrap)", "Projetos (ex.: Elastispacer)"],
    tip: "No início ele é neutro. Na segunda vez em diante, fica agressivo assim que é chamado."
  },

  /* ---------------- SOMBRAS ---------------- */
  {
    id: "shadowpieces",
    name: "Shadow Pieces",
    ptName: "Peças das Sombras (Cavaleiro, Bispo, Torre)",
    category: "shadow",
    icon: "newmoon",
    where: "Superfície – Esculturas de Mármore",
    when: "Lua Nova",
    summary: "Três peças de xadrez possuídas pelas sombras que ficam mais fortes juntas.",
    requirements: [
      "Esculturas de Mármore (Marble Sculptures) consertadas com Mármore Suspeito (Suspicious Marble)",
      "Ou peças de xadrez feitas na Roda de Oleiro (Potter's Wheel) com o Esboço (Sketch)",
      "Lua Nova",
      "Uma picareta"
    ],
    steps: [
      "Encontre as Esculturas de Mármore incompletas e o Mármore Suspeito espalhado perto delas.",
      "Coloque o Mármore Suspeito na escultura correspondente para consertá-la.",
      "Espere a Lua Nova (as esculturas começam a tremer).",
      "Minere a escultura: ela derruba um Esboço e Engrenagens e libera a Peça das Sombras.",
      "As peças sobem de nível ao absorverem umas às outras; no nível 3 elas derrubam o Átrio Sombrio."
    ],
    respawn: "Não renovável pelas esculturas – use os Esboços para criar novas peças",
    drops: ["Átrio Sombrio (Shadow Atrium) – nível 3", "Esboços (Sketches)", "Engrenagens", "Combustível de Pesadelo"],
    tip: "Na Lua Cheia, minerar a escultura gera a versão Mecânica (Clockwork) em vez da Sombria."
  },
  {
    id: "reanimatedskeleton",
    name: "Reanimated Skeleton",
    ptName: "Esqueleto Reanimado (Superfície / Cavernas)",
    category: "shadow",
    icon: "bone",
    where: "Superfície ou Cavernas – onde você montar o esqueleto",
    when: "À noite (versão da superfície)",
    summary: "Um esqueleto antigo trazido de volta pelas sombras. É uma versão mais fraca do Fuelweaver.",
    requirements: [
      "8 Fragmentos de Fóssil (Fossil Fragments) – mineradas nas Cavernas",
      "1 Átrio Sombrio (Shadow Atrium) – das Peças das Sombras nível 3"
    ],
    steps: [
      "Colete 8 Fragmentos de Fóssil.",
      "Monte o Esqueleto Estranho (Odd Skeleton) até ficar na forma correta.",
      "Use o Átrio Sombrio no esqueleto (à noite, se estiver na superfície).",
      "Ele ganha vida e ataca."
    ],
    respawn: "Monte outro esqueleto",
    drops: ["Fragmentos de Fóssil", "Combustível de Pesadelo", "Átrio Sombrio (volta para você)"],
    tip: "A versão das Cavernas é mais forte que a da superfície."
  },
  {
    id: "fuelweaver",
    name: "Ancient Fuelweaver",
    ptName: "Tecelão Ancestral",
    category: "shadow",
    icon: "atrium",
    where: "Cavernas – Átrio Ancestral (Atrium)",
    when: "Qualquer estação",
    summary: "O boss mais icônico das sombras: tece armadilhas, invoca mãos e ossos e drena sua sanidade.",
    requirements: [
      "Chave Ancestral (Ancient Key) – derrubada pelo Guardião Ancestral",
      "8 Fragmentos de Fóssil",
      "1 Átrio Sombrio (Shadow Atrium)",
      "Encontrar o Átrio nas Cavernas"
    ],
    steps: [
      "Derrote o Guardião Ancestral e pegue a Chave Ancestral.",
      "Encontre o Átrio e coloque a chave no Portal Ancestral (Ancient Gateway). O Átrio ativa o ciclo de pesadelo.",
      "Monte o Esqueleto Estranho perto do portal com 8 Fragmentos de Fóssil.",
      "Use o Átrio Sombrio no esqueleto para despertar o Fuelweaver."
    ],
    respawn: "O portal recarrega por 20 dias",
    drops: ["Combustível de Pesadelo", "Thulecite", "Projetos (Bone Armor, Bone Helm, Thurible...)"],
    tip: "O Átrio Sombrio usado é consumido ao derrotá-lo. Retirar a chave encerra o ciclo de pesadelo do Átrio."
  },

  /* ---------------- OCEANO ---------------- */
  {
    id: "malbatross",
    name: "Malbatross",
    ptName: "Malbatroz",
    category: "ocean",
    icon: "wave",
    where: "Oceano – Cardumes de Peixe (Deep Bass Shoals)",
    when: "Qualquer estação",
    summary: "Um pássaro marinho enorme que protege os cardumes e ataca barcos.",
    requirements: [
      "Um barco",
      "Encontrar um Cardume de Deep Bass (marcado no mapa)",
      "Opcional: Vara de Pesca Marítima (Sea Fishing Rod)"
    ],
    steps: [
      "Navegue até um cardume de Deep Bass.",
      "Alguns cardumes (25%) fazem o Malbatroz aparecer quando visitados.",
      "Pescar um Deep Bass também tem 30% de chance de chamá-lo."
    ],
    respawn: "A cada 3 dias os cardumes que podem sumoná-lo são sorteados de novo",
    drops: ["Penas de Malbatroz", "Bico de Malbatroz (Malbatross Bill)", "Carne"],
    tip: "Leve tábuas para consertar o barco: ele adora mergulhar e causar vazamentos."
  },
  {
    id: "crabking",
    name: "Crab King",
    ptName: "Rei Caranguejo",
    category: "ocean",
    icon: "crab",
    where: "Oceano – perto da ilha da Pérola (Crabby Hermit)",
    when: "Qualquer estação",
    summary: "Um caranguejo colossal cuja força depende das gemas que você coloca nele.",
    requirements: [
      "Fazer amizade com a Pérola (Crabby Hermit) completando as tarefas dela",
      "Pérola da Pérola (Pearl's Pearl) – recompensa da amizade",
      "9 gemas no total (as cores definem os poderes dele)",
      "Um barco"
    ],
    steps: [
      "Complete as tarefas da Pérola até ela te dar a Pérola da Pérola.",
      "Vá até o Rei Caranguejo no mar perto da ilha.",
      "Coloque a Pérola da Pérola no encaixe central e mais gemas nos outros encaixes.",
      "Com 9 gemas, ele desperta na forma agressiva e a luta começa."
    ],
    respawn: "Depois de derrotado, reaparece com o tempo",
    drops: ["Pérola Rachada (Cracked Pearl)", "Tributo Celestial Inativo (Inactive Celestial Tribute)", "Gemas", "Garra Imponente"],
    tip: "A Pérola da Pérola conta como 3 gemas de cada cor; Gemas Iridescentes contam como 1 de cada."
  },
  {
    id: "frostjaw",
    name: "Frostjaw",
    ptName: "Mandíbula Gélida",
    category: "ocean",
    icon: "ice",
    where: "Oceano Agitado – Buraco de Pesca no Gelo (Ice Fishing Hole)",
    when: "Qualquer estação (a ilha muda no Inverno)",
    summary: "Um tubarão do gelo que despedaça a ilha de gelo em volta dele enquanto luta.",
    requirements: [
      "Um barco",
      "Encontrar a Placa de Gelo (Ice Sheet) com o Buraco de Pesca no Oceano Agitado",
      "Vara de Pesca Marítima (Sea Fishing Rod)"
    ],
    steps: [
      "Navegue até a ilha de gelo no Oceano Agitado.",
      "Pesque no Buraco de Pesca no Gelo.",
      "O terceiro peixe fisgado faz o Frostjaw aparecer.",
      "Ao ser derrotado, ele não morre: fica passivo e passa a trocar itens."
    ],
    respawn: "Apenas um Frostjaw por buraco",
    drops: ["Trocas: até 5 peixes do oceano → Bootleg Getaway (peixes pesados valem 2)"],
    tip: "A ilha vai encolhendo durante a luta. Tenha um barco por perto para não cair na água."
  },

  /* ---------------- LUNARES ---------------- */
  {
    id: "celestialchampion",
    name: "Celestial Champion",
    ptName: "Campeão Celestial",
    category: "lunar",
    icon: "fullmoon",
    where: "Ilha Lunar – Fissuras Celestiais",
    when: "Qualquer estação",
    summary: "O avatar da Lua, o boss final da história lunar. Luta em várias fases.",
    requirements: [
      "Altar Celestial: 3 Peças do Altar Celestial montadas em uma Fissura Celestial",
      "Tributo Celestial: Tributo Celestial Inativo (do Rei Caranguejo) em uma Fissura",
      "Santuário Celestial (Celestial Sanctum) construído em uma Fissura",
      "Orbe Celestial (Celestial Orb)",
      "Materiais para o Sifonador Lunar (Lunar Siphonator)"
    ],
    steps: [
      "Reúna as peças do Altar Celestial e monte-as em uma Fissura Celestial na Ilha Lunar.",
      "Derrote o Rei Caranguejo para conseguir o Tributo Celestial Inativo e coloque-o em outra Fissura.",
      "Construa o Santuário Celestial em uma terceira Fissura.",
      "Com as três estruturas a menos de ~5 blocos umas das outras, surge a Energia Misteriosa.",
      "Construa o Sifonador Lunar sobre a Energia Misteriosa e melhore-o até o fim.",
      "O Campeão Celestial aparece."
    ],
    respawn: "Pode ser chamado novamente repetindo o Sifonador",
    drops: ["Fragmento Iluminado (Enlightened Shard)", "Projetos do Orbe Celestial", "Abre as Fendas Lunares"],
    tip: "Derrotá-lo desbloqueia as Fendas Lunares e a próxima parte da história com o Wagstaff."
  },
  {
    id: "lunarmutants",
    name: "Armored Bearger / Crystal Deerclops / Possessed Varg",
    ptName: "Gigantes Mutantes Lunares",
    category: "lunar",
    icon: "crystal",
    where: "Superfície – onde estiver a carcaça do gigante",
    when: "Enquanto houver uma Fenda Lunar ativa",
    summary: "Carcaças de Bearger, Deerclops e Varg possuídas por Gestalts, revividas em versões cristalizadas.",
    requirements: [
      "Fendas Lunares ativas no mundo (abertas após derrotar o Campeão Celestial)",
      "A carcaça de um Bearger, Deerclops ou Varg"
    ],
    steps: [
      "Com uma Fenda Lunar ativa, derrote um Bearger, Deerclops ou Varg.",
      "Uma Gestalt possui a carcaça deixada no chão.",
      "O gigante revive como sua versão mutante e a luta recomeça."
    ],
    respawn: "Sempre que houver carcaças com a Fenda ativa",
    drops: ["Itens lunares (Pura Luz / Brilho Puro)", "Partes para a missão do Wagstaff"],
    tip: "Derrotar os três mutantes completa a missão Grainy Transmission e dá a Arca de Faíscas (Spark Ark)."
  }
];
