/*
 * Calendário do mundo: estações, lua e eventos que dependem do dia.
 * Fonte: Don't Starve Wiki (dontstarve.wiki.gg), revisado em dezembro de 2026.
 * Valores das configurações padrão do mundo; o painel permite ajustar a estação inicial e as durações.
 */

// Duração padrão de cada estação, em dias. O mundo começa no Outono.
export const DEFAULT_START = "Outono";
export const DEFAULT_LENGTHS = { Outono: 20, Inverno: 15, Primavera: 20, "Verão": 15 };

// Ciclo da lua: 20 dias, Lua Nova no dia 1 e Lua Cheia no dia 11 (e a cada 20 dias).
// Depois de uma Moonstorm as fases podem mudar de dia.
export const MOON = { cycle: 20, newMoon: 1, fullMoon: 11 };

/*
 * Eventos ligados à estação. A janela de cada evento conta os dias depois do começo da estação:
 *   fixedFrom/fixedTo – número fixo de dias
 *   dayFrom/dayTo     – fração da duração da estação (acompanha estações mais longas ou curtas)
 *   boss     – id do boss (abre a ficha e usa o retrato)
 *   minDay   – o mundo precisa ter passado deste dia
 *   approx   – o dia é uma estimativa
 */
export const SEASON_EVENTS = [
  // Loot Stash aparece 1 a 3 dias depois do começo do Inverno
  { id: "klaus", boss: "klaus", season: "Inverno", fixedFrom: 1, fixedTo: 3, label: "Loot Stash (Klaus) aparece",
    note: "Fica até 1 a 3 dias depois do começo da Primavera." },
  // primeiro Deerclops por volta do dia 30,8 no padrão (dia 10,8 de 15 do Inverno)
  { id: "deerclops", boss: "deerclops", season: "Inverno", dayFrom: 0.72, dayTo: 0.72, approx: true, label: "Deerclops chega",
    note: "Prefere o jogador com 5 ou mais estruturas por perto." },
  // Moose/Goose de 2 a 4 dias depois do começo da Primavera
  { id: "moosegoose", boss: "moosegoose", season: "Primavera", fixedFrom: 2, fixedTo: 4, label: "Moose/Goose pousa",
    note: "Precisa de 3 ou mais estruturas próximas. Vai embora quando chega o Verão." },
  // Antlion surge no Verão quando não está chovendo
  { id: "antlion", boss: "antlion", season: "Verão", fixedFrom: 0, fixedTo: 0, label: "Antlion surge no deserto",
    note: "Só com o chão seco. Sem tributo, causa sinkholes a cada 4 dias, mais ou menos." },
  // Bearger: entre 3,75 e 6,25 dias depois do começo do Outono, com o mundo passado do dia 28
  { id: "bearger", boss: "bearger", season: "Outono", dayFrom: 0.1875, dayTo: 0.3125, minDay: 28, label: "Bearger chega",
    note: "Não vem no primeiro Outono: o mundo precisa ter mais de 28 dias." },
];

/*
 * Ondas de Hounds (configuração padrão): pelo dia do mundo,
 * quantos dias até o próximo ataque e quantos cães por jogador.
 */
export const HOUND_WAVES = [
  { upTo: 8, gap: [5, 8], count: "2" },
  { upTo: 10, gap: [5, 10], count: "2" },
  { upTo: 25, gap: [5, 10], count: "3 a 4" },
  { upTo: 50, gap: [7, 12], count: "4 a 6" },
  { upTo: 100, gap: [9, 14], count: "5 a 7" },
  { upTo: Infinity, gap: [11, 16], count: "7 a 10" },
];
// Chance de vir Red Hound (Verão e Outono) ou Blue Hound (Inverno e Primavera) no lugar de um cão comum.
export const SPECIAL_HOUNDS = [
  { upTo: 16, chance: 0 },
  { upTo: 31, chance: 10 },
  { upTo: 51, chance: 20 },
  { upTo: 76, chance: 33 },
  { upTo: Infinity, chance: 50 },
];
