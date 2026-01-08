import type { ArmyEntry } from "../domain/types";

export const army: ArmyEntry[] = [
  {
    id: "entry-rubrics-1",
    unitId: "rubrics",
    leaderId: "infernal-master",
    profileCounts: { rubric: 9, aspiring: 1 }, // 👈 важно
    note_ru: "10 моделей: 9 рубриков + 1 колдун",
  },

  {
    id: "rubrics-10-exalted",
    unitId: "rubrics",
    leaderId: "exalted-sorcerer",
    profileCounts: { rubric: 9, aspiring: 1 },
    note_ru: "Рубрики 9 + Колдун 1 (лидер: Возвышенный колдун)",
  },

  {
    id: "rubrics-5-exalted-disc",
    unitId: "rubrics",
    leaderId: "exalted-sorcerer-disc",
    profileCounts: { rubric: 4, aspiring: 1 },
    note_ru: "Рубрики 4 + Колдун 1 (лидер: Возвышенный колдун на диске)",
  },

  {
    id: "scarabs-5",
    unitId: "scarabs",
    profileCounts: { sot: 4, "sot-sorc": 1 },
    note_ru: "Скарабеи: 4 терминатора + 1 колдун (всего 5).",
  },
  {
    id: "heldrake-1",
    unitId: "heldrake",
    profileCounts: { heldrake: 1 },
    note_ru: "Хелдрейк (1).",
  },
  {
    id: "mutalith-1",
    unitId: "mutalith",
    profileCounts: { mutalith: 1 },
    note_ru: "Муталитовый вихревой зверь (1).",
  },
  {
    id: "tzaangors-10-a",
    unitId: "tzaangors",
    profileCounts: { tzaangor: 10 },
    note_ru: "Тзаангоры ×10 (отряд A).",
  },
  {
    id: "tzaangors-10-b",
    unitId: "tzaangors",
    profileCounts: { tzaangor: 10 },
    note_ru: "Тзаангоры ×10 (отряд B).",
  },
];

export const armyById: Record<string, ArmyEntry> = Object.fromEntries(
  army.map((e) => [e.id, e]),
);
