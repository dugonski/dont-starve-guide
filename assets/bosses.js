/*
 * Dados dos bosses de Don't Starve Together.
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), revisado em dezembro de 2026.
 *
 * Cada boss:
 *   id (também é o nome da imagem em assets/img/<id>.webp),
 *   name (inglês), ptName (nome em português), category, icon (ícone de reserva),
 *   hp, where, when, summary, requirements, steps, respawn, drops, tip
 */
window.CATEGORIES = [
  { id: "all",      label: "Todos" },
  { id: "seasonal", label: "Sazonais" },
  { id: "giant",    label: "Superfície" },
  { id: "caves",    label: "Cavernas & Ruínas" },
  { id: "shadow",   label: "Sombras" },
  { id: "ocean",    label: "Oceano" },
  { id: "lunar",    label: "Lunares" }
];

window.BOSSES = [
  /* ================= SAZONAIS ================= */
  {
    id: "deerclops",
    name: "Deerclops",
    ptName: "Cervíclope",
    category: "seasonal",
    icon: "winter",
    hp: "4.000",
    where: "Superfície – nasce a cerca de 40 blocos de um jogador",
    when: "Inverno",
    summary: "Gigante de um olho só que surge no inverno para destruir sua base e congelar tudo ao redor.",
    requirements: [
      "Ser Inverno",
      "Ter pelo menos um jogador na superfície",
      "Nenhum item é necessário: ele vem sozinho"
    ],
    steps: [
      "Sobreviva até o Inverno. O primeiro Deerclops costuma aparecer por volta do dia 30.",
      "Ele escolhe um jogador como alvo e prefere quem tem 5 ou mais estruturas por perto (a até 20 blocos).",
      "Os gemidos graves e os passos distantes são o aviso de que ele está chegando.",
      "Leve-o para longe da base antes de lutar."
    ],
    respawn: "Uma vez a cada Inverno (dá para mudar nas configurações do mundo)",
    drops: ["Olho de Cervíclope (Deerclops Eyeball)", "Carne x8", "Esboço da Figura"],
    tip: "Se ninguém estiver na superfície, ele espera alguém subir e aparece 60 segundos depois. Se ficar fora da tela, some no começo da Primavera."
  },
  {
    id: "moosegoose",
    name: "Moose/Goose",
    ptName: "Ganso-Alce",
    category: "seasonal",
    icon: "spring",
    hp: "6.000",
    where: "Superfície – Ninhos de Ganso-Alce",
    when: "Primavera",
    summary: "Mãe furiosa que bota ovos gigantes e protege seus filhotes (Moslings) a qualquer custo.",
    requirements: [
      "Ser Primavera",
      "Encontrar um Ninho de Ganso-Alce (o mundo gera até 9 deles)"
    ],
    steps: [
      "Entre 2 e 4 dias depois do início da Primavera, metade dos ninhos fica ocupada.",
      "Os ovos aparecem algumas horas depois de ela chegar.",
      "Chegue perto do ninho para provocar a luta."
    ],
    respawn: "Toda Primavera",
    drops: ["Carne x6", "Coxas x2", "Penas de Pluma (Down Feather) x3–5", "Esboço da Figura"],
    tip: "Quando os ovos chocam 5 Moslings, ela vai embora voando. Ela também some quando o Verão começa, mesmo no meio da luta."
  },
  {
    id: "antlion",
    name: "Antlion",
    ptName: "Formiga-Leão",
    category: "seasonal",
    icon: "summer",
    hp: "6.000",
    where: "Superfície – Deserto do Oásis (sempre no mesmo lugar)",
    when: "Verão, sem chuva",
    summary: "Criatura enterrada no Oásis que abre buracos (sinkholes) pelo mapa se não for acalmada.",
    requirements: [
      "Ser Verão, sem chuva e com o chão seco",
      "Encontrar o local dela no Deserto do Oásis (um desenho de areia e terra no chão)"
    ],
    steps: [
      "No Verão, a Formiga-Leão aparece no seu ponto fixo do Oásis.",
      "Dê itens a ela para acalmá-la (ela troca por recompensas) ou ataque-a para começar a luta.",
      "Se você a ignorar, ela abre buracos perto dos jogadores na superfície e derruba pedras nas Cavernas."
    ],
    respawn: "Todo Verão",
    drops: ["Pedra do Deserto (Desert Stone) x6–8", "Carne x4", "Pedras x2–4"],
    tip: "Se chover, ou se o Verão acabar enquanto ela estiver só trocando itens, ela vai embora."
  },
  {
    id: "bearger",
    name: "Bearger",
    ptName: "Urso-Texugo",
    category: "seasonal",
    icon: "autumn",
    hp: "6.000",
    where: "Superfície – aparece perto de um jogador",
    when: "Outono (a partir do segundo Outono)",
    summary: "Urso gigante e faminto que come tudo pelo caminho, até colmeias e baús com comida.",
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
    drops: ["Pele Grossa (Thick Fur)", "Carne x8", "Esboço da Figura"],
    tip: "Ele não vai embora sozinho. A Pele Grossa serve para fazer o Hibearnation Vest e o Insulated Pack."
  },
  {
    id: "klaus",
    name: "Klaus",
    ptName: "Klaus",
    category: "seasonal",
    icon: "winter",
    hp: "10.000 (27.440 enfurecido)",
    where: "Superfície – Esconderijo de Saque (Loot Stash), em Floresta Decídua ou Bioma Mosaico",
    when: "Inverno",
    summary: "Ser acorrentado que guarda um saco de tesouros, acompanhado de dois Veados com Gemas.",
    requirements: [
      "Ser Inverno: o Loot Stash surge 1–3 dias depois do início do Inverno, ou no dia 1 durante o evento Winter's Feast",
      "Uma Galhada de Veado (Deer Antler)"
    ],
    steps: [
      "Pegue uma Galhada de Veado: ela cai dos Veados Sem Olhos com chifres quando eles dão chifradas em coisas como árvores.",
      "Encontre o Loot Stash (um saco grande; muda de lugar a cada Inverno).",
      "Use a Galhada de Veado nele. Ela se quebra, deixa um Fragmento de Osso e Klaus aparece.",
      "Derrote Klaus para pegar a Galhada de Cervo (Stag Antler), que é a chave certa.",
      "Use a Galhada de Cervo no Loot Stash para abri-lo."
    ],
    respawn: "Todo Inverno (o Loot Stash some 1–3 dias depois do início da Primavera)",
    drops: ["Galhada de Cervo (Stag Antler)", "Carvão", "Carne de Monstro", "Esboço da Figura", "Saque: 4 Pacotes de Suprimentos"],
    tip: "Matar um dos veados, ou afastá-los mais de 30 unidades de Klaus, deixa ele enfurecido: 2,744x mais vida e dano e 64% de redução de dano."
  },

  /* ================= SUPERFÍCIE ================= */
  {
    id: "dragonfly",
    name: "Dragonfly",
    ptName: "Libélula Dragão",
    category: "giant",
    icon: "fire",
    hp: "27.500",
    where: "Superfície – Ninho da Libélula, no Deserto (Badlands)",
    when: "O ano todo",
    summary: "Libélula flamejante que vive cercada de poças de magma de onde saem as Lavae.",
    requirements: [
      "Encontrar o Ninho da Libélula no Deserto",
      "Nenhum item é necessário: ela já está lá"
    ],
    steps: [
      "Vá até a arena da Libélula.",
      "Chegue perto ou ataque para começar a luta.",
      "Quando a última Lava de uma leva morre, ela fica enfurecida (dano em dobro) ou sai voando para chamar mais Lavae."
    ],
    respawn: "20 dias (o padrão; dá para mudar nas configurações do mundo)",
    drops: ["Escamas (Scales)", "Gemas de todas as cores", "Pepitas de Ouro", "Ovo de Lava (até 1)", "Projeto da Fornalha de Escamas (raro)", "Carne", "Esboço da Figura"],
    tip: "Matar ou congelar a última Lava antes que ela morra sozinha deixa a Libélula sempre enfurecida."
  },
  {
    id: "beequeen",
    name: "Bee Queen",
    ptName: "Abelha Rainha",
    category: "giant",
    icon: "bee",
    hp: "22.500",
    where: "Superfície – Colmeia Gigante (Gigantic Beehive)",
    when: "O ano todo",
    summary: "A rainha das abelhas, que sai da colmeia gigante acompanhada de Abelhas Guardas.",
    requirements: [
      "Encontrar a Colmeia Gigante (fica em uma mancha de mel)",
      "Um martelo"
    ],
    steps: [
      "Martele a Colmeia Gigante até ela se romper.",
      "A Abelha Rainha sai, deixa uma mancha de mel e chama as Abelhas Guardas.",
      "Ela ataca automaticamente quem chegar perto."
    ],
    respawn: "Se for deixada em paz, ela volta para a colmeia, e dá para martelar de novo na hora",
    drops: ["Geleia Real x6–7", "Coroa da Abelha Rainha", "Mel x3–4", "Favo x1–2", "Ferrão", "Projeto do Embrulho (Bundling Wrap, raro)", "Esboço da Figura"],
    tip: "Ela causa 10 de dano a mais no Walter, que é alérgico a abelhas."
  },
  {
    id: "treeguard",
    name: "Treeguard",
    ptName: "Guarda-Árvore",
    category: "giant",
    icon: "autumn",
    hp: "2.100 / 3.000 / 3.750 (conforme o tamanho)",
    where: "Superfície – florestas de Pinheiros (Evergreens)",
    when: "A partir do dia 4",
    summary: "Um pinheiro que ganha vida e ataca quem anda derrubando árvores.",
    requirements: [
      "Cortar Pinheiros (Evergreens), de qualquer tamanho",
      "Ser pelo menos o dia 4"
    ],
    steps: [
      "Cada Pinheiro derrubado tem 1,33% de chance de transformar um Pinheiro próximo em Guarda-Árvore.",
      "Depois do dia 30 podem surgir até 2 de uma vez, e depois do dia 80, até 3.",
      "No set piece Floresta Viva (Living Forest) já existem até 10 Guarda-Árvores dormindo desde o dia 1."
    ],
    respawn: "Sempre que você cortar árvores",
    drops: ["Toras Vivas (Living Log) x6", "Carne de Monstro"],
    tip: "Para acalmá-lo, plante Pinhas perto dele. Pinheiros Gordos (Lumpy) podem gerar o Guarda-Árvore Gordo."
  },
  {
    id: "spiderqueen",
    name: "Spider Queen",
    ptName: "Aranha Rainha",
    category: "giant",
    icon: "eye",
    hp: "2.500",
    where: "Superfície – Ninho de Aranha de nível 3",
    when: "O ano todo",
    summary: "Uma aranha gigante que sai de ninhos superdesenvolvidos e gera aranhas sem parar.",
    requirements: [
      "Um Ninho de Aranha nível 3 (o maior) que já esteja \"transbordando\"",
      "Um jogador ou criatura passando por perto"
    ],
    steps: [
      "Deixe um Ninho de Aranha crescer até o nível 3.",
      "Quando ele cresce demais, a Rainha sai quando alguém chega perto.",
      "Assombrar o ninho como fantasma tem 10% de chance de liberar a Rainha."
    ],
    respawn: "O ninho volta ao nível 1 e pode crescer de novo",
    drops: ["Chapéu de Aranha (Spiderhat)", "Carne de Monstro x4", "Seda x4", "Ovos de Aranha"],
    tip: "Ela dorme à noite se não estiver em combate. O Webber não é atacado, a não ser que ataque primeiro."
  },
  {
    id: "lordfruitflies",
    name: "Lord of the Fruit Flies",
    ptName: "Senhor das Moscas-das-Frutas",
    category: "giant",
    icon: "farm",
    hp: "1.500",
    where: "Superfície – sua horta",
    when: "A partir do dia 35",
    summary: "Mosca gigante que aparece para estragar as plantações e chama até 4 Moscas-das-Frutas.",
    requirements: [
      "15 ou mais plantas da horta totalmente crescidas a até 1,5 bloco umas das outras",
      "Estar presente quando a 15ª planta chegar ao 4º estágio",
      "O mundo ter mais de 35 dias"
    ],
    steps: [
      "Plante uma horta grande e deixe as plantas crescerem juntas.",
      "Fique por perto quando a 15ª planta amadurecer.",
      "Cada planta que apodrece adianta o timer em meio dia."
    ],
    respawn: "20 dias (não aparece enquanto existir outro no mundo)",
    drops: ["Fruta da Mosca Amigável (se ainda não existir uma no mundo)", "Carne Folhosa", "Sementes x4–8"],
    tip: "A Mosca Amigável cuida das suas plantas. Ele não persegue você por mais de 7,5 blocos."
  },
  {
    id: "eyeofterror",
    name: "Eye of Terror",
    ptName: "Olho do Terror",
    category: "giant",
    icon: "eye",
    hp: "5.000",
    where: "Superfície – aparece perto de um jogador (onde quer que esteja o Terrário)",
    when: "À noite",
    summary: "Um olho gigante de outro mundo que investe contra você e chama Espiões Suspeitos.",
    requirements: [
      "O Terrário (Terrarium), que fica em um Baú Suspeito (Conspicuous Chest) em uma Floresta",
      "Ser noite"
    ],
    steps: [
      "Abra o Baú Suspeito e pegue o Terrário.",
      "Coloque o Terrário no chão e toque nele (ou toque nele já de noite).",
      "No começo da noite, o Olho do Terror desce perto de um jogador."
    ],
    respawn: "O Terrário fica dormente por 15 dias depois da vitória",
    drops: ["Leite Leitoso (Milky Whites) x3–5", "Máscara do Olho (Eye Mask)", "Carne de Monstro x2–4", "Esboço da Figura"],
    tip: "Se ele não morrer até o amanhecer, foge, mas volta na noite seguinte com a mesma vida. Ele recupera 250 de vida a cada noite em que não for chamado."
  },
  {
    id: "twinsofterror",
    name: "Twins of Terror",
    ptName: "Gêmeos do Terror",
    category: "giant",
    icon: "eye",
    hp: "10.000 cada",
    where: "Superfície – a partir do Terrário",
    when: "À noite",
    summary: "Versão difícil do Olho do Terror: dois olhos mecânicos, Retinazor e Spazmatism.",
    requirements: [
      "O Terrário",
      "1 Combustível de Pesadelo (Nightmare Fuel) para corromper o Terrário",
      "Ser noite"
    ],
    steps: [
      "Use 1 Combustível de Pesadelo no Terrário. A planta dentro dele murcha.",
      "Ative o Terrário corrompido.",
      "À noite, Retinazor e Spazmatism aparecem juntos."
    ],
    respawn: "O Terrário fica dormente por 15 dias depois da vitória",
    drops: ["Gema Amarela (Retinazor) / Gema Verde (Spazmatism)", "Engrenagens x3–5", "Fios Desgastados x1–2", "Componente Elétrico x2–3", "Combustível de Pesadelo x2–4", "Escudo do Terror e Esboço (ao derrotar os dois)"],
    tip: "Pular uma noite depois de já ter chamado os Gêmeos também deixa o Terrário dormente."
  },

  /* ================= CAVERNAS & RUÍNAS ================= */
  {
    id: "toadstool",
    name: "Toadstool",
    ptName: "Sapo-Cogumelo",
    category: "caves",
    icon: "mushroom",
    hp: "52.500",
    where: "Cavernas – um de 3 buracos cercados por 3 lagos",
    when: "O ano todo",
    summary: "Sapo gigante e tóxico que cria cogumelos explosivos e nuvens de esporos.",
    requirements: [
      "Encontrar o Chapéu do Toadstool (Toadstool Cap): só um dos 3 buracos tem o chapéu de cada vez",
      "Um machado"
    ],
    steps: [
      "Ache o buraco com o cogumelo grande e solitário nas Cavernas.",
      "Corte o cogumelo com o machado.",
      "O Toadstool sai do buraco. Se você abandonar a luta, ele volta a se enterrar."
    ],
    respawn: "Um novo chapéu aparece em um buraco aleatório 20 dias depois",
    drops: ["Pele de Cogumelo (Shroom Skin), mais uma a 70% e a 40% da vida", "Chapéus de cogumelo das 3 cores", "Carne x3–5", "Coxa de Sapo", "2 Projetos raros (Funcap e Cogulâmpada)", "Esboço da Figura"],
    tip: "Destrua os Sporecaps rápido, porque eles deixam o Toadstool mais forte. Abaixo de 40% de vida, ele pula e causa terremotos."
  },
  {
    id: "miserytoadstool",
    name: "Misery Toadstool",
    ptName: "Sapo-Cogumelo da Miséria",
    category: "caves",
    icon: "mushroom",
    hp: "99.999",
    where: "Cavernas – Chapéu do Toadstool",
    when: "O ano todo",
    summary: "Versão muito mais forte do Toadstool, com cogumelos pretos de pintas amarelas.",
    requirements: [
      "Chapéu do Toadstool",
      "Um Canário Volátil (Volatile Canary)",
      "Um machado"
    ],
    steps: [
      "Coloque um Canário em uma Gaiola nas Cavernas enquanto o Toadstool estiver vivo. Em 6–12 minutos ele fica envenenado (volátil).",
      "Faça o Canário Volátil explodir perto do Chapéu do Toadstool (basta soltá-lo no chão).",
      "O chapéu vira o Chapéu da Miséria. Corte-o com o machado em até 8 minutos, senão ele volta ao normal."
    ],
    respawn: "Igual ao Toadstool",
    drops: ["Pele de Cogumelo x2, mais uma a 70%, 40% e 20% da vida", "Projetos garantidos da Cogulâmpada (Glowcap) e da Napsack", "Projetos de Funcap"],
    tip: "É uma das lutas mais difíceis do jogo. Leve armadura e muita cura."
  },
  {
    id: "ancientguardian",
    name: "Ancient Guardian",
    ptName: "Guardião Ancestral",
    category: "caves",
    icon: "ruins",
    hp: "10.000 (2ª fase abaixo de 6.000)",
    where: "Ruínas – arena no fim do Labirinto",
    when: "O ano todo",
    summary: "Um minotauro mecânico que protege as Ruínas e investe contra os pilares.",
    requirements: [
      "Chegar às Ruínas, no fundo das Cavernas",
      "Atravessar o Labirinto até a arena com pilares"
    ],
    steps: [
      "Desça às Cavernas e encontre as Ruínas.",
      "Vá até a arena do Labirinto: o Guardião já está lá.",
      "Chegue perto (a menos de 6 blocos) para ele atacar."
    ],
    respawn: "Volta quando o Ancient Fuelweaver é derrotado",
    drops: ["Chifre do Guardião (Guardian's Horn)", "Baú Ornamentado Grande, com a Chave Ancestral dentro", "Carne x8", "Projeto do Andaime de Pilar (raro)", "Esboço da Figura"],
    tip: "Faça-o bater nos pilares para atordoá-lo. Na 2ª fase ele pula e esmaga o chão: desviar do pulo também o atordoa."
  },
  {
    id: "nightmarewerepig",
    name: "Nightmare Werepig",
    ptName: "Porco-Lobisomem do Pesadelo",
    category: "caves",
    icon: "chain",
    hp: "10.000",
    where: "Cavernas – Bioma de Lama (Muddy Biome)",
    when: "Desde o início do mundo",
    summary: "Um porco gigante preso por correntes de sombra entre três pilares, pedindo para ser libertado.",
    requirements: [
      "Encontrar o porco acorrentado entre 3 Pilares Rachados (Cracked Pillars) no Bioma de Lama",
      "Uma picareta",
      "Uma ferramenta de mineração forte (ex.: Pick/Axe)"
    ],
    steps: [
      "Com qualquer picareta, retire a camada de Mármore de cada pilar.",
      "Com uma ferramenta de mineração forte, faça os 3 pilares expostos vibrarem ao mesmo tempo.",
      "Com os 3 vibrando juntos, ele quebra as correntes e a luta começa."
    ],
    respawn: "Derrote o Scrappy Werepig e espere mais 10 dias",
    drops: ["Puro Horror (Pure Horror) x4–5", "Combustível de Pesadelo", "Projetos de Elmo, Armadura, Muro e Pilar de Pedra Dread", "Esboço da Figura"],
    tip: "Faça-o acertar os pilares com o golpe de esmagar: é o único jeito de quebrá-los, e cada um dá 3–4 Pedras Dread (Dreadstone)."
  },
  {
    id: "scrappywerepig",
    name: "Scrappy Werepig",
    ptName: "Porco-Lobisomem Sucateiro",
    category: "caves",
    icon: "junk",
    hp: "10.000",
    where: "Superfície – Ferro-Velho (Junk Yard), na Pilha de Sucata Instável",
    when: "10 dias depois de derrotar o Nightmare Werepig",
    summary: "Depois de derrotado, o Porco-Lobisomem volta à superfície armado com sucata.",
    requirements: [
      "Ter derrotado o Nightmare Werepig",
      "Esperar 10 dias",
      "Encontrar o Ferro-Velho (geralmente em uma Floresta de Pinheiros)"
    ],
    steps: [
      "Derrote o Nightmare Werepig nas Cavernas e espere 10 dias.",
      "Vasculhe 3 vezes a Pilha de Sucata Instável (Teetering Junk Pile).",
      "Ele sai do lixo, e o lixo que voa junto pode machucar quem estiver perto."
    ],
    respawn: "Alterna com o Nightmare Werepig",
    drops: ["Sucata (Scrap) x4", "Horizon Expandinator", "Auto-Mat-O-Chanic", "Scrappy Chapauldron (se ele estava de armadura)", "Esboço da Figura"],
    tip: "Ele tem 20% de redução de dano. Se for teleportado, volta para a pilha de sucata."
  },
  {
    id: "greatdepthsworm",
    name: "Great Depths Worm",
    ptName: "Grande Verme das Profundezas",
    category: "caves",
    icon: "bone",
    hp: "5.000",
    where: "Cavernas – no lugar de um ataque de Vermes",
    when: "A partir do dia 25",
    summary: "Ancestral gigante dos Vermes das Profundezas, que engole e digere quem estiver por perto.",
    requirements: [
      "Estar nas Cavernas durante um Ataque de Vermes (Cave Worm Attack)",
      "O mundo ter mais de 25 dias"
    ],
    steps: [
      "Depois do dia 25, cada ataque de Vermes tem 5% de chance de ser o Grande Verme.",
      "A chance sobe 5% a cada ataque normal, até 50%, e volta para 5% quando ele aparece.",
      "Ele substitui o ataque inteiro e vai atrás de um grupo de jogadores."
    ],
    respawn: "Em ataques de Vermes futuros",
    drops: ["Carne de Monstro x3–5", "Baga Luminosa (Glow Berry)", "Esboço da Figura"],
    tip: "Ele é perigoso de atacar enquanto está se movendo. A digestão causa dano, mas não mata."
  },

  /* ================= SOMBRAS ================= */
  {
    id: "shadowpieces",
    name: "Shadow Pieces",
    ptName: "Peças das Sombras (Cavaleiro, Bispo, Torre)",
    category: "shadow",
    icon: "newmoon",
    hp: "Nível 3: 7.500 a 10.000",
    where: "Superfície – Esculturas de Mármore ou Peças de Xadrez",
    when: "Lua Nova",
    summary: "Três peças de xadrez possuídas pelas sombras, que ficam mais fortes quando uma delas morre.",
    requirements: [
      "Esculturas de Mármore consertadas com Mármore Suspeito, ou Peças de Xadrez feitas na Roda de Oleiro a partir do Esboço",
      "Lua Nova (as esculturas tremem)",
      "Uma picareta ou um martelo"
    ],
    steps: [
      "Conserte as Esculturas de Mármore com o Mármore Suspeito que está espalhado por perto.",
      "Na Lua Nova, minere a escultura (ou martele a Peça de Xadrez) que estiver tremendo.",
      "A Peça das Sombras correspondente sai. Esculturas e peças a até 15 unidades também quebram e liberam as suas.",
      "Quando uma peça morre, as outras próximas sobem de nível. No nível 3 elas soltam o Átrio Sombrio."
    ],
    respawn: "Faça novas Peças de Xadrez com os Esboços na Roda de Oleiro",
    drops: ["Átrio Sombrio (Shadow Atrium), no nível 3", "Armadura da Noite e Espada Sombria, no nível 3", "Combustível de Pesadelo", "Esboços e Engrenagens (das esculturas)"],
    tip: "Na Lua Cheia, minerar a escultura gera a versão Mecânica (Clockwork). Peças de Xadrez feitas de Fragmento Lunar não viram sombras."
  },
  {
    id: "reanimatedskeleton",
    name: "Reanimated Skeleton",
    ptName: "Esqueleto Reanimado",
    category: "shadow",
    icon: "bone",
    hp: "4.000",
    where: "Superfície (à noite) ou Cavernas, onde você montar o esqueleto",
    when: "À noite (versão da superfície)",
    summary: "Um esqueleto antigo trazido de volta pelas sombras. É uma versão mais fraca do Fuelweaver.",
    requirements: [
      "8 Fósseis (Fossil Fragments), minerados nas Cavernas",
      "1 Átrio Sombrio (Shadow Atrium), das Peças das Sombras nível 3"
    ],
    steps: [
      "Junte os 8 Fósseis e monte o Esqueleto Estranho (Odd Skeleton) até ficar na forma certa.",
      "Use o Átrio Sombrio no esqueleto. Na superfície, isso precisa ser feito à noite.",
      "O esqueleto ganha vida. Quem estiver perto perde 40 de sanidade na hora."
    ],
    respawn: "Monte o esqueleto de novo",
    drops: ["Fósseis x8", "Átrio Sombrio (volta para você)", "Combustível de Pesadelo (versão das Cavernas)"],
    tip: "A versão da superfície não ataca e morre ao amanhecer. A das Cavernas luta de verdade."
  },
  {
    id: "fuelweaver",
    name: "Ancient Fuelweaver",
    ptName: "Tecelão Ancestral",
    category: "shadow",
    icon: "atrium",
    hp: "16.000",
    where: "Cavernas – Átrio, junto ao Portal Ancestral",
    when: "O ano todo",
    summary: "O boss mais icônico das sombras: tece armadilhas, invoca mãos e ossos e drena sua sanidade.",
    requirements: [
      "Chave Ancestral (Ancient Key), que está no baú que aparece ao matar o Guardião Ancestral",
      "8 Fósseis",
      "1 Átrio Sombrio (Shadow Atrium)"
    ],
    steps: [
      "Derrote o Guardião Ancestral e pegue a Chave Ancestral no Baú Ornamentado Grande.",
      "Encontre o Átrio e encaixe a chave no Portal Ancestral (Ancient Gateway).",
      "Monte o Esqueleto Estranho com os 8 Fósseis perto do portal.",
      "Use o Átrio Sombrio no esqueleto para despertar o Fuelweaver. Quem estiver perto perde 40 de sanidade."
    ],
    respawn: "O portal recarrega por 20 dias antes de aceitar a chave de novo",
    drops: ["Fósseis x8", "Combustível de Pesadelo x4–6", "Turíbulo Sombrio (Shadow Thurible)", "Elmo de Osso e Armadura de Osso", "Rosa"],
    tip: "Ao derrotá-lo, as Ruínas se regeneram, o Guardião volta e aparece uma Mão que Acena. Dar 5 Pedras Dread a ela abre a Fenda das Sombras."
  },
  {
    id: "blightedbatilisk",
    name: "Blighted Hound Batilisk",
    ptName: "Batilisco Cão Arruinado",
    category: "shadow",
    icon: "eye",
    hp: "3.000",
    where: "Cavernas – Caverna do Morcegão, no bioma de Estalagmites Altas",
    when: "Depois de começar o Ritual do Átrio",
    summary: "Versão corrompida do Batilisco Cão: mais vida, dano planar e um clone quando fica com metade da vida.",
    requirements: [
      "Ter começado o Ritual do Átrio (entregar a Pedra-Chave na Mão que Acena)",
      "O Batilisco Cão (Hound Batilisk), que sai da Caverna do Morcegão ao entardecer e à noite",
      "O Ancient Fuelweaver amigável (do Átrio Sombrio Possuído) ou um Cetro do Rei corrompido"
    ],
    steps: [
      "Comece o Ritual do Átrio para receber o Átrio Sombrio Possuído.",
      "Nas Cavernas, use o Átrio Sombrio Possuído em um Esqueleto Estranho montado para chamar o Fuelweaver amigável.",
      "Leve o Fuelweaver (ou use um Cetro do Rei corrompido) até o Batilisco Cão para corrompê-lo."
    ],
    respawn: "A Caverna do Morcegão cria um novo Batilisco em 10 dias",
    drops: ["Laringe Arruinada (Blighted Larynx), item do ritual", "Esboço da Figura"],
    tip: "Abaixo de 50% de vida, ele se divide em dois com a mesma vida."
  },
  {
    id: "blightedrockmaster",
    name: "Blighted Rock Master",
    ptName: "Mestre das Rochas Arruinado",
    category: "shadow",
    icon: "ruins",
    hp: "5.000",
    where: "Cavernas – Planícies Rochosas, com uma manada de Lagostas de Pedra",
    when: "Depois de começar o Ritual do Átrio",
    summary: "Versão corrompida do Mestre das Rochas, o líder das Lagostas de Pedra.",
    requirements: [
      "Ter começado o Ritual do Átrio",
      "Um Mestre das Rochas (Rock Master): uma Lagosta de Pedra grande vira Mestre a cada 10–20 dias",
      "O Ancient Fuelweaver amigável ou um Cetro do Rei corrompido"
    ],
    steps: [
      "Encontre o Mestre das Rochas nas Planícies Rochosas (só existe um por vez).",
      "Traga o Fuelweaver amigável para perto dele, ou use um Cetro do Rei corrompido.",
      "Ele vira o Mestre das Rochas Arruinado."
    ],
    respawn: "Um novo Mestre das Rochas surge em 10–20 dias",
    drops: ["Garra Arruinada (Blighted Claw), item do ritual", "Esboço da Figura"],
    tip: "As Lagostas de Pedra próximas ficam agressivas, mas só assistem a luta."
  },
  {
    id: "blightedworm",
    name: "Blighted Great Depths Worm",
    ptName: "Grande Verme Arruinado",
    category: "shadow",
    icon: "bone",
    hp: "6.000",
    where: "Cavernas – em um ataque de Vermes",
    when: "Depois de começar o Ritual do Átrio",
    summary: "Versão corrompida do Grande Verme, com mais segmentos, dano planar e fúria quando fica com metade da vida.",
    requirements: [
      "Ter começado o Ritual do Átrio (a partir daí os ataques de Vermes passam a ser sempre do Grande Verme)",
      "O Ancient Fuelweaver amigável ou um Cetro do Rei corrompido"
    ],
    steps: [
      "Espere um ataque de Vermes: depois do ritual, ele sempre vem como Grande Verme.",
      "Corrompa o Grande Verme com o Fuelweaver amigável ou com o Cetro do Rei corrompido.",
      "Ele vira o Grande Verme Arruinado."
    ],
    respawn: "O Grande Verme continua aparecendo até um Arruinado ser derrotado",
    drops: ["Tripas Arruinadas (Blighted Guts), item do ritual", "Ácaro do Pavor (Dread Mite)", "Puro Horror x2–3", "Combustível de Pesadelo x1–3", "Esboço da Figura"],
    tip: "Quando digere um jogador, ele solta 3 Ácaros do Pavor. Com metade da vida, fica 50% mais rápido."
  },
  {
    id: "shroudedqueen",
    name: "Shrouded Queen",
    ptName: "Rainha Encoberta (Charlie)",
    category: "shadow",
    icon: "newmoon",
    hp: "18.500",
    where: "Cavernas – arena do Ritual, a partir do Portal Ancestral",
    when: "Com a Fenda das Sombras ativa",
    summary: "Charlie fundida às sombras. É o desfecho da história do Átrio.",
    requirements: [
      "Ter derrotado o Ancient Fuelweaver e aberto a Fenda das Sombras (5 Pedras Dread para a Mão que Acena)",
      "A Pedra-Chave (Keystone), que fica no Relicário da Sala da Chave",
      "A Chave Ancestral",
      "Os 3 itens do ritual: Laringe, Garra e Tripas Arruinadas"
    ],
    steps: [
      "Leve a Pedra-Chave ao Portal Ancestral. Uma mão aparece: entregue a Pedra-Chave e a Chave Ancestral.",
      "Charlie aparece, marca 3 círculos em volta do portal e solta o Átrio Sombrio Possuído.",
      "Use o Átrio Possuído para chamar o Fuelweaver amigável e corromper os 3 bosses Arruinados.",
      "Coloque a Laringe, a Garra e as Tripas Arruinadas nos círculos.",
      "Depois de uma cena, todos são levados para a arena e a luta começa."
    ],
    respawn: "Coloque os 3 itens do ritual nos círculos de novo",
    drops: ["Puro Horror x5–6", "Combustível de Pesadelo x2–3", "Esboço da Figura"],
    tip: "Ela não pega fogo, não dorme e não congela. Projéteis que acertam nela viram Horrores Enxameadores."
  },
  {
    id: "umbral",
    name: "Umbral Abomination",
    ptName: "Abominação Umbral",
    category: "shadow",
    icon: "eye",
    hp: "16.000",
    where: "Cavernas – centro da arena da Rainha Encoberta",
    when: "Logo depois da Rainha Encoberta",
    summary: "A forma física de Shrouden, a entidade das sombras que estava fundida à Rainha.",
    requirements: [
      "Derrotar a Rainha Encoberta (Shrouded Queen)"
    ],
    steps: [
      "Vença a Rainha Encoberta.",
      "Pouco depois, a Abominação Umbral aparece no centro da arena.",
      "Derrote-a para encerrar o ritual."
    ],
    respawn: "Junto com a Rainha Encoberta",
    drops: ["Puro Horror x5–6", "Pedra Dread x4–6", "Farrapos Sombrios x4–6", "Combustível de Pesadelo x2–3", "Ao sair da arena: Cetro do Rei, Tocha da Rainha e Rosto da Rainha", "Esboço da Figura"],
    tip: "Ela não congela, não pega fogo e não dorme. Depois da vitória, o Grande Verme volta a aparecer sempre até um Arruinado ser derrotado."
  },

  /* ================= OCEANO ================= */
  {
    id: "malbatross",
    name: "Malbatross",
    ptName: "Malbatroz",
    category: "ocean",
    icon: "wave",
    hp: "5.000",
    where: "Oceano – Cardumes de Robalo Fundo (Deep Bass Shoals)",
    when: "O ano todo",
    summary: "Um pássaro marinho enorme que protege os cardumes e mergulha contra os barcos.",
    requirements: [
      "Um barco",
      "Encontrar um Cardume de Robalo Fundo (tem ícone no mapa)",
      "Opcional: Vara de Pesca Marítima"
    ],
    steps: [
      "Navegue até um cardume de Robalo Fundo.",
      "Só 25% dos cardumes chamam o Malbatroz quando visitados. A cada 3 dias os cardumes são sorteados de novo.",
      "Fisgar um Robalo Fundo também tem 30% de chance de chamá-lo."
    ],
    respawn: "5 a 15 dias depois de morrer",
    drops: ["Carne x7", "Bico de Malbatroz", "Penas de Malbatroz (até 24)", "Gemas Azuis x2–3", "Gema Amarela (5%)", "Esboço da Figura"],
    tip: "Leve tábuas para consertar o barco, porque ele adora mergulhar e abrir vazamentos."
  },
  {
    id: "crabking",
    name: "Crab King",
    ptName: "Rei Caranguejo",
    category: "ocean",
    icon: "crab",
    hp: "12.000",
    where: "Oceano – cercado de Pilhas de Rocha Marinha",
    when: "O ano todo",
    summary: "Um caranguejo colossal cuja força depende das gemas que você coloca nele.",
    requirements: [
      "Um barco",
      "9 gemas para encaixar nele (as cores definem os poderes)",
      "Para a história lunar: a Pérola da Pérola (Pearl's Pearl), ganha ao completar 10 tarefas da Pérola"
    ],
    steps: [
      "Ache uma Mensagem na Garrafa para revelar a Ilha da Pérola e complete as tarefas dela até ganhar a Pérola da Pérola.",
      "Encontre o Rei Caranguejo no mar (o Detector Astral ajuda).",
      "Encaixe 9 gemas nele; a Pérola da Pérola vai no encaixe do centro.",
      "Com a 9ª gema, ele fica agressivo e chama Garras Imponentes e Torres de Canhão."
    ],
    respawn: "20 dias (dá para mudar nas configurações do mundo)",
    drops: ["Gemas encaixadas", "Tributo Celestial Inativo (se a Pérola da Pérola estava encaixada)", "Pérola Rachada (no lugar da Pérola da Pérola)", "Carne x5–6", "Sinos de Concha", "Kits de Para-choque x8", "Projeto do Tridente Estridente", "Esboço da Figura"],
    tip: "A Pérola da Pérola conta como 3 gemas de cada cor. O Tributo afunda: recupere-o com o Guincho (Pinchin' Winch)."
  },
  {
    id: "frostjaw",
    name: "Frostjaw",
    ptName: "Mandíbula Gélida",
    category: "ocean",
    icon: "ice",
    hp: "8.000",
    where: "Oceano Agitado – Buraco de Pesca no Gelo, na Placa de Gelo",
    when: "O ano todo",
    summary: "Um tubarão de gelo que despedaça a ilha de gelo em volta dele enquanto luta.",
    requirements: [
      "Um barco",
      "Encontrar a Placa de Gelo (Ice Sheet) no Oceano Agitado",
      "Vara de Pesca Marítima (Sea Fishing Rod)"
    ],
    steps: [
      "Navegue até a Placa de Gelo e ache o Buraco de Pesca no Gelo.",
      "Pesque nele com a Vara de Pesca Marítima.",
      "Ao fisgar o 3º Robalo Fundo, o Frostjaw aparece.",
      "Quando derrotado ele não morre: fica passivo e passa a trocar itens."
    ],
    respawn: "Só um Frostjaw por buraco",
    drops: ["Trocas: até 5 peixes do oceano dão Bootleg Getaway (peixes pesados valem 2)"],
    tip: "Desvie andando para os lados. Se ficar preso entre paredes de gelo, quebre-as com uma Pick/Axe."
  },

  /* ================= LUNARES ================= */
  {
    id: "celestialchampion",
    name: "Celestial Champion",
    ptName: "Campeão Celestial",
    category: "lunar",
    icon: "fullmoon",
    hp: "10.000 + 13.000 + 14.000 (3 fases)",
    where: "Ilha Lunar – Fissuras Celestiais",
    when: "O ano todo",
    summary: "O avatar da Lua e o boss final da primeira parte da história lunar. Luta em três fases.",
    requirements: [
      "Detector Astral: Moon Stone e Thulecite, liberado no Arquivo Ancestral",
      "As 3 peças do Altar Celestial (mineradas das Formações Convidativas na Ilha Lunar)",
      "Tributo Celestial (do Rei Caranguejo com a Pérola da Pérola)",
      "Santuário Celestial (2 partes, achadas com o Detector Astral)",
      "Sifonador Lunar: Estática Contida, 8 Sucatas, 15 Lumilunas, 30 Fragmentos Lunares, Orbe Celestial e 2 Componentes Elétricos"
    ],
    steps: [
      "Ative o Arquivo Ancestral com uma Gema Iridescente e libere o Detector Astral.",
      "Ache e junte as peças do Altar, do Tributo e do Santuário.",
      "Na Ilha Lunar, monte cada estrutura sobre uma Fissura Celestial, em triângulo.",
      "Aparece a Energia Misteriosa e começa a Tempestade Lunar. Encontre o Wagstaff nela para ganhar o projeto do Sifonador Lunar.",
      "Construa o Sifonador sobre a Energia Misteriosa e melhore-o até o fim: o Campeão aparece."
    ],
    respawn: "Pode ser chamado de novo com o Sifonador",
    drops: ["Fragmento Iluminado (Enlightened Shard)", "Fragmentos Lunares x13–26", "Rochas Lunares x8–14", "Fragmentos Lunares Infundidos x6–12", "Esboço da Figura"],
    tip: "Entregar o Fragmento Iluminado ao Grainy Transmission abre as Fendas Lunares e muda o mundo para sempre."
  },
  {
    id: "crystaldeerclops",
    name: "Crystal Deerclops",
    ptName: "Cervíclope de Cristal",
    category: "lunar",
    icon: "crystal",
    hp: "6.000",
    where: "Superfície – na carcaça de um Deerclops",
    when: "Com uma Fenda Lunar ativa (no Inverno)",
    summary: "A carcaça de um Deerclops possuída por uma Gestalt Invasora e coberta de cristais.",
    requirements: [
      "Uma Fenda Lunar ativa no mundo",
      "Derrotar um Deerclops"
    ],
    steps: [
      "Com uma Fenda Lunar aberta, derrote um Deerclops.",
      "Uma Gestalt Invasora possui a carcaça.",
      "O Deerclops volta como Cervíclope de Cristal."
    ],
    respawn: "A cada Deerclops morto enquanto houver uma Fenda ativa",
    drops: ["Brilho Puro (Pure Brilliance) x1–2", "Podre x3–4", "Gelo x1–2", "Esboço da Figura"],
    tip: "Queimar a carcaça com uma Tocha antes da possessão impede a luta. Ele é um dos 3 mutantes da missão do Wagstaff."
  },
  {
    id: "armoredbearger",
    name: "Armored Bearger",
    ptName: "Urso-Texugo Blindado",
    category: "lunar",
    icon: "crystal",
    hp: "8.000",
    where: "Superfície – na carcaça de um Bearger",
    when: "Com uma Fenda Lunar ativa (no Outono)",
    summary: "A carcaça de um Bearger reanimada por uma Gestalt Invasora e blindada de cristal.",
    requirements: [
      "Uma Fenda Lunar ativa no mundo",
      "Derrotar um Bearger"
    ],
    steps: [
      "Com uma Fenda Lunar aberta, derrote um Bearger.",
      "Uma Gestalt Invasora possui a carcaça.",
      "Ele volta como Urso-Texugo Blindado."
    ],
    respawn: "A cada Bearger morto enquanto houver uma Fenda ativa",
    drops: ["Brilho Puro x1–2", "Podre x3–4", "Esboço da Figura"],
    tip: "Queime a carcaça com uma Tocha ou um Cajado de Fogo se não quiser lutar."
  },
  {
    id: "possessedvarg",
    name: "Possessed Varg",
    ptName: "Varg Possuído",
    category: "lunar",
    icon: "crystal",
    hp: "3.000",
    where: "Superfície – na carcaça de um Varg",
    when: "Com uma Fenda Lunar ativa",
    summary: "A carcaça de um Varg (ou Varg de Gengibre) reanimada por uma Gestalt, cuspindo chamas frias.",
    requirements: [
      "Uma Fenda Lunar ativa no mundo",
      "Derrotar um Varg"
    ],
    steps: [
      "Depois de abrir as Fendas, siga os Montes de Terra Suspeitos com dentes e marcas de garra.",
      "Eles levam a um Varg e seus Cães comendo um Koalefante.",
      "Derrote o Varg com uma Fenda ativa: a Gestalt possui a carcaça e ele volta como Varg Possuído."
    ],
    respawn: "A cada Varg morto enquanto houver uma Fenda ativa",
    drops: ["Brilho Puro x1–2", "Fragmentos Lunares x3–6", "Podre x2–3", "Esboço da Figura"],
    tip: "Derrotar os 3 mutantes (Cervíclope, Urso-Texugo e Varg) completa a missão do Grainy Transmission e dá a Arca de Faíscas (Spark Ark)."
  },
  {
    id: "celestialrevenant",
    name: "Celestial Revenant",
    ptName: "Retornado Celestial",
    category: "lunar",
    icon: "fullmoon",
    hp: "8.000",
    where: "Oceano – Ilha da Pérola (Hermit Island) transformada pelo Wagstaff",
    when: "Durante a missão do Wagstaff (Hostile Takeover)",
    summary: "O Campeão Celestial de volta, cheio de energia lunar, com proteção planar e regeneração.",
    requirements: [
      "Ter derrotado os 3 gigantes mutantes",
      "Ter expulsado a Pérola e transformado a Ilha da Pérola em octógono com Extrapoladores de Substrato",
      "6 Phasmo-Encapsuladores com Gestalts presas"
    ],
    steps: [
      "Depois dos 3 mutantes, o Fabricador Nocional aparece na Ilha da Pérola e o Grainy Transmission dá as instruções.",
      "Preencha a ilha com Extrapoladores de Substrato até surgir a Construção Não Revelada.",
      "Capture Gestalts com Phasmo-Encapsuladores e entregue-as.",
      "Ao colocar o 6º Phasmo-Encapsulador, o Retornado Celestial aparece."
    ],
    respawn: "Depois do Celestial Scion: monte o W.A.R.B.O.T. e coloque 6 Phasmo-Encapsuladores em volta",
    drops: ["Brilho Puro x2", "Rocha Lunar x3–5", "Fragmentos Lunares x2–5", "Fragmentos Lunares Infundidos x2–5"],
    tip: "Os ataques são os mesmos da fase 1 do Campeão Celestial, mas ele causa 30 de dano planar e regenera vida."
  },
  {
    id: "warbot",
    name: "Enlightened W.A.R.B.O.T.",
    ptName: "W.A.R.B.O.T. Iluminado",
    category: "lunar",
    icon: "junk",
    hp: "22.500",
    where: "Oceano – centro da Ilha da Pérola transformada",
    when: "Depois do Retornado Celestial",
    summary: "O robô gigante do Wagstaff, energizado pelo Retornado Celestial e acompanhado de Terramites e Warblers.",
    requirements: [
      "Derrotar o Retornado Celestial e capturá-lo em um Phasmo-Encapsulador",
      "A Construção Não Revelada no centro da ilha"
    ],
    steps: [
      "Derrote o Retornado Celestial e capture-o.",
      "Entregue o Retornado encapsulado ao Grainy Transmission: a construção vira o W.A.R.B.O.T.",
      "Coloque o Retornado dentro do W.A.R.B.O.T. para revelar o Seletor Fulcronial.",
      "Ative o Seletor para começar a luta."
    ],
    respawn: "Depois do Scion: faça o Kit Base e as 3 Peças do W.A.R.B.O.T. no Fabricador Nocional",
    drops: ["Engrenagens (0–1)", "Componente Elétrico (0–1)", "Sucata x1–2", "Esboço da Figura"],
    tip: "Abaixo de 17.000 de vida, ele dispara mísseis que perseguem fontes de calor. Afaste fogueiras e Pedras Térmicas quentes."
  },
  {
    id: "celestialscion",
    name: "Celestial Scion",
    ptName: "Herdeiro Celestial",
    category: "lunar",
    icon: "fullmoon",
    hp: "16.000",
    where: "Oceano – Ilha da Pérola transformada",
    when: "Logo depois do W.A.R.B.O.T. Iluminado",
    summary: "O último boss da história lunar. Na primeira vitória, o Wagstaff é levado junto com ele.",
    requirements: [
      "Derrotar o Enlightened W.A.R.B.O.T."
    ],
    steps: [
      "Destrua o W.A.R.B.O.T. Iluminado.",
      "O Herdeiro Celestial surge dele e a luta continua.",
      "Na ilha, enquanto ele existir, sua Sanidade vira Iluminação."
    ],
    respawn: "Refaça a sequência: W.A.R.B.O.T., Retornado e Herdeiro",
    drops: ["Joia Celestial x5", "Brilho Puro x5–7", "Fios Desgastados x2–3", "Engrenagens x1–2", "Luva e Prancheta do Wagstaff (só na 1ª vez)", "Esboço da Figura"],
    tip: "Na primeira vitória, o Wagstaff vai embora para sempre, o que muda o mundo de vez. Não dá para teleportá-lo com o Telelocator Staff."
  }
];
