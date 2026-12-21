/*
 * Ordem de progressão do checklist.
 *
 * TIERS: etapas da jornada, na ordem em que aparecem.
 * PROGRESSION: para cada boss (na ordem sugerida dentro da etapa):
 *   tier     – etapa
 *   prereqs  – bosses que precisam ser derrotados antes (o card fica bloqueado até lá)
 *   season   – estação em que o boss aparece (para o destaque "nesta estação")
 */
export const TIERS = [
  { id: "inicio",   label: "Começo",   desc: "Os primeiros anos: gigantes das estações e ameaças da superfície." },
  { id: "meio",     label: "Meio de jogo", desc: "Bosses que pedem preparo, exploração das Caves e do oceano." },
  { id: "avancado", label: "Avançado", desc: "Ruins, Atrium e o início da história lunar." },
  { id: "endgame",  label: "Endgame",  desc: "Rifts, o ritual da Shrouded Queen e a missão do Wagstaff." }
];

export const PROGRESSION = [
  // Começo
  { id: "treeguard",          tier: "inicio" },
  { id: "spiderqueen",        tier: "inicio" },
  { id: "deerclops",          tier: "inicio", season: "Inverno" },
  { id: "moosegoose",         tier: "inicio", season: "Primavera" },
  { id: "antlion",            tier: "inicio", season: "Verão" },
  { id: "bearger",            tier: "inicio", season: "Outono" },
  { id: "lordfruitflies",     tier: "inicio" },

  // Meio de jogo
  { id: "klaus",              tier: "meio", season: "Inverno" },
  { id: "eyeofterror",        tier: "meio" },
  { id: "malbatross",         tier: "meio" },
  { id: "shadowpieces",       tier: "meio" },
  { id: "reanimatedskeleton", tier: "meio", prereqs: ["shadowpieces"] },
  { id: "nightmarewerepig",   tier: "meio" },
  { id: "scrappywerepig",     tier: "meio", prereqs: ["nightmarewerepig"] },
  { id: "greatdepthsworm",    tier: "meio" },
  { id: "dragonfly",          tier: "meio" },
  { id: "beequeen",           tier: "meio" },
  { id: "frostjaw",           tier: "meio" },
  { id: "toadstool",          tier: "meio" },

  // Avançado
  { id: "ancientguardian",    tier: "avancado" },
  { id: "twinsofterror",      tier: "avancado" },
  { id: "fuelweaver",         tier: "avancado", prereqs: ["ancientguardian", "shadowpieces"] },
  { id: "crabking",           tier: "avancado" },
  { id: "celestialchampion",  tier: "avancado", prereqs: ["crabking"] },
  { id: "miserytoadstool",    tier: "avancado" },

  // Endgame
  { id: "crystaldeerclops",   tier: "endgame", prereqs: ["celestialchampion"], season: "Inverno" },
  { id: "armoredbearger",     tier: "endgame", prereqs: ["celestialchampion"], season: "Outono" },
  { id: "possessedvarg",      tier: "endgame", prereqs: ["celestialchampion"] },
  { id: "celestialrevenant",  tier: "endgame", prereqs: ["crystaldeerclops", "armoredbearger", "possessedvarg"] },
  { id: "warbot",             tier: "endgame", prereqs: ["celestialrevenant"] },
  { id: "celestialscion",     tier: "endgame", prereqs: ["warbot"] },
  { id: "blightedbatilisk",   tier: "endgame", prereqs: ["fuelweaver"] },
  { id: "blightedrockmaster", tier: "endgame", prereqs: ["fuelweaver"] },
  { id: "blightedworm",       tier: "endgame", prereqs: ["fuelweaver"] },
  { id: "shroudedqueen",      tier: "endgame", prereqs: ["nightmarewerepig", "blightedbatilisk", "blightedrockmaster", "blightedworm"] },
  { id: "umbral",             tier: "endgame", prereqs: ["shroudedqueen"] }
];
