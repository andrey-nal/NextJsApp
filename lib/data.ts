import type { Dataset } from "./types";

/**
 * Тестовые данные. Структура повторяет будущие таблицы базы (соревнование, сезон, команда, матч),
 * поэтому позже их можно заменить ответом API без переделки страниц.
 * Клубы и города вымышленные.
 */
export const dataset: Dataset = {
  competitions: [
    { id: "c-nord", name: "Северная лига", country: "Норвелия" },
    { id: "c-cup", name: "Кубок побережья", country: "Норвелия" },
  ],
  seasons: [
    { id: "s-nord-26", competitionId: "c-nord", label: "2026/27" },
    { id: "s-cup-26", competitionId: "c-cup", label: "2026/27" },
  ],
  teams: [
    { id: "t-bor", name: "Борейская Гавань", short: "БОР", city: "Борей", color: "#0e7c86" },
    { id: "t-kam", name: "Камнеград", short: "КАМ", city: "Камнеград", color: "#6b4e9b" },
    { id: "t-luk", name: "Лукоморье Юнайтед", short: "ЛУК", city: "Лукоморье", color: "#e8743b" },
    { id: "t-vel", name: "Велес", short: "ВЕЛ", city: "Велесова", color: "#2e9e6b" },
    { id: "t-ost", name: "Остров Сокол", short: "ОСТ", city: "Остров", color: "#c8433b" },
    { id: "t-tum", name: "Туманный Берег", short: "ТУМ", city: "Берег", color: "#4a6fa5" },
  ],
  matches: [
    { id: "m01", seasonId: "s-nord-26", competitionId: "c-nord", round: 1, kickoff: "2026-11-07T15:00:00Z", homeId: "t-bor", awayId: "t-kam", status: "finished", homeGoals: 2, awayGoals: 1 },
    { id: "m02", seasonId: "s-nord-26", competitionId: "c-nord", round: 1, kickoff: "2026-11-07T17:30:00Z", homeId: "t-luk", awayId: "t-vel", status: "finished", homeGoals: 0, awayGoals: 0 },
    { id: "m03", seasonId: "s-nord-26", competitionId: "c-nord", round: 1, kickoff: "2026-11-08T14:00:00Z", homeId: "t-ost", awayId: "t-tum", status: "finished", homeGoals: 3, awayGoals: 2 },
    { id: "m04", seasonId: "s-nord-26", competitionId: "c-nord", round: 2, kickoff: "2026-11-14T15:00:00Z", homeId: "t-kam", awayId: "t-luk", status: "finished", homeGoals: 1, awayGoals: 1 },
    { id: "m05", seasonId: "s-nord-26", competitionId: "c-nord", round: 2, kickoff: "2026-11-14T17:30:00Z", homeId: "t-vel", awayId: "t-ost", status: "finished", homeGoals: 2, awayGoals: 0 },
    { id: "m06", seasonId: "s-nord-26", competitionId: "c-nord", round: 2, kickoff: "2026-11-15T14:00:00Z", homeId: "t-tum", awayId: "t-bor", status: "finished", homeGoals: 0, awayGoals: 4 },
    { id: "m07", seasonId: "s-nord-26", competitionId: "c-nord", round: 3, kickoff: "2026-12-10T16:00:00Z", homeId: "t-bor", awayId: "t-luk", status: "live", homeGoals: 1, awayGoals: 1 },
    { id: "m08", seasonId: "s-nord-26", competitionId: "c-nord", round: 3, kickoff: "2026-12-12T15:00:00Z", homeId: "t-kam", awayId: "t-vel", status: "upcoming", homeGoals: null, awayGoals: null },
    { id: "m09", seasonId: "s-nord-26", competitionId: "c-nord", round: 3, kickoff: "2026-12-13T14:00:00Z", homeId: "t-ost", awayId: "t-tum", status: "upcoming", homeGoals: null, awayGoals: null },
    { id: "m10", seasonId: "s-cup-26", competitionId: "c-cup", round: 1, kickoff: "2026-12-05T13:00:00Z", homeId: "t-vel", awayId: "t-bor", status: "finished", homeGoals: 1, awayGoals: 3 },
    { id: "m11", seasonId: "s-cup-26", competitionId: "c-cup", round: 1, kickoff: "2026-12-05T15:00:00Z", homeId: "t-tum", awayId: "t-kam", status: "finished", homeGoals: 2, awayGoals: 2 },
    { id: "m12", seasonId: "s-cup-26", competitionId: "c-cup", round: 2, kickoff: "2026-12-19T15:00:00Z", homeId: "t-luk", awayId: "t-ost", status: "upcoming", homeGoals: null, awayGoals: null },
  ],
};
