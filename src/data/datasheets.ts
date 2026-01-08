// src/data/datasheets.ts
import type { Datasheet } from "../domain/types";
import { NONE_WEAPON_ID } from "../domain/loadout";

export const datasheets: Datasheet[] = [
  // -------------------- RUBRIC MARINES --------------------
  {
    id: "rubrics",
    name_ru: "Рубрик-марины",
    kind: "unit",
    profiles: [
      {
        id: "rubric",
        name_ru: "Рубрик-марин",
        stats: { M: '6"', T: 4, Sv: "3+", W: 2, Ld: "7+", OC: 2, Inv: "5+" },
      },
      {
        id: "aspiring",
        name_ru: "Стремящийся колдун",
        stats: { M: '6"', T: 4, Sv: "3+", W: 3, Ld: "6+", OC: 2, Inv: "5+" },
      },
    ],

    ranged: [
      {
        id: "inferno-bolt-pistol",
        name_ru: "Инферно болт-пистолет",
        range: '12"',
        attacks: "1",
        skill: "3+",
        strength: "4",
        ap: "-1",
        damage: "1",
        type_tags: ["ПИСТОЛЕТ"],
      },
      {
        id: "inferno-boltgun",
        name_ru: "Инферно болтган",
        range: '24"',
        attacks: "2",
        skill: "3+",
        strength: "4",
        ap: "-2",
        damage: "1",
      },
      {
        id: "malefic-curse",
        name_ru: "Зловещее проклятие",
        range: '24"',
        attacks: "3",
        skill: "3+",
        strength: "4",
        ap: "-3",
        damage: "1",
        type_tags: ["ПСАЙКЕР", "DEVASTATING WOUNDS"],
      },
      {
        id: "soulreaper",
        name_ru: "Пушка «Жнец душ»",
        range: '24"',
        attacks: "6",
        skill: "3+",
        strength: "6",
        ap: "-2",
        damage: "1",
        type_tags: ["DEVASTATING WOUNDS"],
      },
      {
        id: "warpflame-pistol",
        name_ru: "Варпфлейм-пистолет",
        range: '12"',
        attacks: "D6",
        skill: "—",
        strength: "3",
        ap: "-1",
        damage: "1",
        type_tags: ["ПИСТОЛЕТ", "TORRENT", "IGNORES COVER"],
      },
      {
        id: "warpflamer",
        name_ru: "Варпфлеймер",
        range: '12"',
        attacks: "D6",
        skill: "—",
        strength: "4",
        ap: "-1",
        damage: "1",
        type_tags: ["TORRENT", "IGNORES COVER"],
      },
    ],
    melee: [
      {
        id: "close-combat",
        name_ru: "Оружие ближнего боя",
        range: "Ближний бой",
        attacks: "2",
        skill: "3+",
        strength: "4",
        ap: "0",
        damage: "1",
      },
      {
        id: "force-weapon",
        name_ru: "Силовое оружие",
        range: "Ближний бой",
        attacks: "3",
        skill: "3+",
        strength: "6",
        ap: "-1",
        damage: "D3",
        type_tags: ["ПСАЙКЕР"],
      },
    ],

    wargearSlots: [
      // Рубрики: inferno boltgun -> (any number) warpflamer, (max 1) soulreaper
      {
        id: "rubric-main",
        title_ru: "Основное оружие (Рубрики)",
        label_ru: "Основное оружие (Рубрики)",
        profileId: "rubric",
        slotType: "perModel",
        defaultWeaponId: "inferno-boltgun",
        options: ["warpflamer", "soulreaper"],
        // можно заменить хоть всех, но soulreaper ограничен отдельно:
        optionMax: { soulreaper: 1 },
      },

      // Рубрики: всегда close combat weapon (не редактируем)
      {
        id: "rubric-melee",
        title_ru: "Ближний бой (Рубрики)",
        label_ru: "Ближний бой (Рубрики)",
        profileId: "rubric",
        slotType: "perModel",
        defaultWeaponId: "close-combat",
        options: [],
        hidden: true,
      },

      // 1 модель в юните может взять Icon of Flame (аддон)
      {
        id: "rubric-icon",
        title_ru: "Икона (Рубрики)",
        label_ru: "Икона (Рубрики)",
        profileId: "rubric",
        slotType: "addon",
        pool: { scope: "unit", n: 1 },
        defaultWeaponId: NONE_WEAPON_ID,
        options: ["icon-of-flame"],
        replaceLimit: { kind: "fixed", n: 1 },
        optionMax: { "icon-of-flame": 1 },
      },

      // Aspiring: inferno bolt pistol -> warpflame pistol
      {
        id: "aspiring-pistol",
        title_ru: "Пистолет (Колдун)",
        label_ru: "Пистолет (Колдун)",
        profileId: "aspiring",
        slotType: "perModel",
        defaultWeaponId: "inferno-bolt-pistol",
        options: ["warpflame-pistol"],
        replaceLimit: { kind: "fixed", n: 1 },
      },

      // Aspiring: всегда malefic curse (не редактируем)
      {
        id: "aspiring-psychic",
        title_ru: "Психическая атака (Колдун)",
        label_ru: "Психическая атака (Колдун)",
        profileId: "aspiring",
        slotType: "perModel",
        defaultWeaponId: "malefic-curse",
        options: [],
        hidden: true,
      },

      // Aspiring: всегда force weapon (не редактируем)
      {
        id: "aspiring-melee",
        title_ru: "Ближний бой (Колдун)",
        label_ru: "Ближний бой (Колдун)",
        profileId: "aspiring",
        slotType: "perModel",
        defaultWeaponId: "force-weapon",
        options: [],
        hidden: true,
      },
    ],

    abilities: [
      {
        name_ru: "Фракция: Кабал колдунов (только Стремящийся колдун)",
        text_ru:
          "Этот юнит относится к правилам фракции «Кабал колдунов». Применимо только к модели «Стремящийся колдун».",
      },
      {
        name_ru: "Приносящие перемены",
        text_ru:
          "Когда модель этого юнита делает дальнобойную атаку, перебрасывай броски на ранение «1».\n" +
          "Если цель находится в зоне маркера цели, который ты не контролируешь, вместо этого можно перебрасывать бросок на ранение.",
      },
      {
        name_ru: "Икона пламени (снаряжение)",
        text_ru:
          "Пока в юните есть носитель Иконы пламени: дальнобойное оружие моделей этого юнита (кроме ПЕРСОНАЖЕЙ) получает правило IGNORES COVER.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru:
          "Все модели: ПЕХОТА, BATTLELINE, ХАОС, ТЗИНЧ, RUBRICAE, РУБРИК-МАРИНЫ.\n" +
          "Только «Стремящийся колдун»: ПСАЙКЕР.",
      },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },

  // -------------------- INFERNAL MASTER (LEADER) --------------------
  {
    id: "infernal-master",
    name_ru: "Инфернальный мастер",
    kind: "leader",
    profiles: [
      {
        id: "leader",
        name_ru: "Инфернальный мастер",
        stats: { M: '6"', T: 4, Sv: "3+", W: 4, Ld: "6+", OC: 1, Inv: "5+" },
      },
    ],
    ranged: [
      {
        id: "im-inferno-bolt-pistol",
        name_ru: "Инферно болт-пистолет",
        range: '12"',
        attacks: "1",
        skill: "2+",
        strength: "4",
        ap: "-1",
        damage: "1",
        type_tags: ["ПИСТОЛЕТ"],
      },
      {
        id: "im-fires-abyss-witchfire",
        name_ru: "Огни Бездны — ведьмопламя",
        range: '18"',
        attacks: "D6",
        skill: "—",
        strength: "6",
        ap: "-2",
        damage: "1",
        type_tags: ["ПСАЙКЕР", "TORRENT"],
      },
      {
        id: "im-fires-abyss-focused",
        name_ru: "Огни Бездны — сфокусированное ведьмопламя",
        range: '18"',
        attacks: "2D6",
        skill: "—",
        strength: "6",
        ap: "-2",
        damage: "1",
        type_tags: ["HAZARDOUS", "ПСАЙКЕР", "TORRENT"],
      },
    ],
    melee: [
      {
        id: "im-force-weapon",
        name_ru: "Силовое оружие",
        range: "Ближний бой",
        attacks: "4",
        skill: "3+",
        strength: "6",
        ap: "-1",
        damage: "D3",
        type_tags: ["ПСАЙКЕР"],
      },
    ],
    abilities: [
      {
        name_ru: "Малефический Маэлстром (псих.)",
        text_ru:
          "Пока эта модель ведёт отряд, оружие моделей в этом отряде получает правило SUSTAINED HITS 1.",
      },
      {
        name_ru: "Проблеск вечности (псих.)",
        text_ru:
          "Один раз за ход вы можете изменить результат одного броска на попадание, одного броска на ранение или одного спасброска, сделанного для этой модели, на немодифицированную 6.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru: "ПЕХОТА, ПЕРСОНАЖ, ПСАЙКЕР, ХАОС, ТЗИНЧ, ИНФЕРНАЛЬНЫЙ МАСТЕР.",
      },
    ],
  },

  // -------------------- HELDRAKE --------------------
  {
    id: "heldrake",
    name_ru: "Хелдрейк",
    kind: "unit",
    profiles: [
      {
        id: "heldrake",
        name_ru: "Heldrake",
        stats: { M: '20"', T: 9, Sv: "3+", W: 12, Ld: "6+", OC: 0, Inv: "5+" },
      },
    ],
    ranged: [
      {
        id: "baleflamer",
        name_ru: "Baleflamer",
        range: '12"',
        attacks: "D6+3",
        skill: "—",
        strength: "6",
        ap: "-2",
        damage: "2",
        type_tags: ["IGNORES COVER", "TORRENT"],
      },
      {
        id: "hades-autocannon",
        name_ru: "Hades autocannon",
        range: '36"',
        attacks: "6",
        skill: "3+",
        strength: "8",
        ap: "-2",
        damage: "2",
      },
    ],
    melee: [
      {
        id: "heldrake-claws",
        name_ru: "Heldrake claws",
        range: "Ближний бой",
        attacks: "5",
        skill: "3+",
        strength: "7",
        ap: "-1",
        damage: "2",
        type_tags: ["ANTI-FLY 2+", "DEVASTATING WOUNDS"],
      },
    ],
    wargearSlots: [
      // Hades autocannon -> baleflamer (1 модель)
      {
        id: "heldrake-ranged",
        title_ru: "Оружие (замена)",
        label_ru: "Hades autocannon → Baleflamer",
        profileId: "heldrake",
        slotType: "perModel",
        defaultWeaponId: "hades-autocannon",
        options: ["baleflamer"],
        replaceLimit: { kind: "fixed", n: 1 },
        optionMax: { baleflamer: 1 },
      },

      // Claws всегда (скрыто, чтобы просто учитывалось как ×1)
      {
        id: "heldrake-melee",
        title_ru: "Ближний бой",
        label_ru: "Heldrake claws",
        profileId: "heldrake",
        slotType: "perModel",
        pool: { scope: "profile", n: 1 },
        defaultWeaponId: "heldrake-claws",
        options: [],
        hidden: true,
      },
    ],
    abilities: [
      { name_ru: "CORE", text_ru: "Deadly Demise D3, Hover." },
      {
        name_ru: "Flame-wreathed",
        text_ru:
          "Каждый раз, когда эта модель завершает Normal move, выберите один вражеский отряд, над которым она пролетела (moved over) в ходе этого перемещения. До конца хода модели в этом отряде не могут получать Benefit of Cover.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru: "VEHICLE, AIRCRAFT, FLY, DAEMON, CHAOS, TZEENTCH, HELDRAKE.",
      },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },

  // -------------------- MUTALITH VORTEX BEAST --------------------
  {
    id: "mutalith",
    name_ru: "Муталитовый вихревой зверь",
    kind: "unit",
    profiles: [
      {
        id: "mutalith",
        name_ru: "Mutalith Vortex Beast",
        stats: { M: '10"', T: 10, Sv: "4+", W: 13, Ld: "6+", OC: 4, Inv: "5+" },
      },
    ],
    ranged: [
      {
        id: "warp-vortex-blast",
        name_ru: "Warp vortex — blast",
        range: '24"',
        attacks: "D6+3",
        skill: "3+",
        strength: "9",
        ap: "-2",
        damage: "2",
        type_tags: ["BLAST"],
      },
      {
        id: "warp-vortex-beam",
        name_ru: "Warp vortex — beam",
        range: '36"',
        attacks: "1",
        skill: "3+",
        strength: "18",
        ap: "-3",
        damage: "D6+6",
        type_tags: ["DEVASTATING WOUNDS"],
      },
      {
        id: "warp-vortex-torrent",
        name_ru: "Warp vortex — torrent",
        range: '18"',
        attacks: "2D6",
        skill: "—",
        strength: "6",
        ap: "-1",
        damage: "1",
        type_tags: ["TORRENT", "IGNORES COVER"],
      },
    ],
    melee: [
      {
        id: "betentacled-maw",
        name_ru: "Betentacled maw",
        range: "Ближний бой",
        attacks: "15",
        skill: "3+",
        strength: "7",
        ap: "0",
        damage: "2",
      },
      {
        id: "mutalith-claws",
        name_ru: "Mutalith claws",
        range: "Ближний бой",
        attacks: "5",
        skill: "3+",
        strength: "10",
        ap: "-2",
        damage: "3",
      },
    ],
    // нет варгира — но можно добавить скрытые слоты, чтобы потом считать ×1 каждого профиля
    wargearSlots: [
      { id: "mut-wv-blast", title_ru: "Warp vortex — blast", label_ru: "Warp vortex — blast", profileId: "mutalith", slotType: "perModel", pool: { scope: "profile", n: 1 }, defaultWeaponId: "warp-vortex-blast", options: [], hidden: true },
      { id: "mut-wv-beam", title_ru: "Warp vortex — beam", label_ru: "Warp vortex — beam", profileId: "mutalith", slotType: "perModel", pool: { scope: "profile", n: 1 }, defaultWeaponId: "warp-vortex-beam", options: [], hidden: true },
      { id: "mut-wv-torrent", title_ru: "Warp vortex — torrent", label_ru: "Warp vortex — torrent", profileId: "mutalith", slotType: "perModel", pool: { scope: "profile", n: 1 }, defaultWeaponId: "warp-vortex-torrent", options: [], hidden: true },
      { id: "mut-maw", title_ru: "Betentacled maw", label_ru: "Betentacled maw", profileId: "mutalith", slotType: "perModel", pool: { scope: "profile", n: 1 }, defaultWeaponId: "betentacled-maw", options: [], hidden: true },
      { id: "mut-claws", title_ru: "Mutalith claws", label_ru: "Mutalith claws", profileId: "mutalith", slotType: "perModel", pool: { scope: "profile", n: 1 }, defaultWeaponId: "mutalith-claws", options: [], hidden: true },
    ],
    abilities: [
      { name_ru: "CORE", text_ru: "Deadly Demise D6, Feel No Pain 5+." },
      {
        name_ru: "Mutating Vortex (Aura)",
        text_ru:
          "В конце вашей Movement phase бросьте один D6 за каждый вражеский отряд в пределах 6 инчей от этой модели: при результате 2–3 этот отряд получает 1 mortal wound; при результате 4–5 этот отряд получает D3 mortal wounds; при результате 6 этот отряд получает D6 mortal wounds. Затем каждый вражеский отряд в пределах этой способности должен пройти Battle-shock test.",
      },
      {
        name_ru: "Immateriel Flare (Aura)",
        text_ru:
          "Пока дружественная модель THOUSAND SONS PSYCHER находится в пределах 6 инчей от этой модели, каждый раз, когда эта модель Channels the Warp, добавьте 1 к результату Psychic test. Это не суммируется (not cumulative) с любыми другими модификаторами результата Psychic test.",
      },
      { name_ru: "Ключевые слова", text_ru: "MONSTER, CHAOS, TZEENTCH, MUTANT, MUTALITH VORTEX BEAST." },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },

    // -------------------- EXALTED SORCERER (LEADER) --------------------
  {
    id: "exalted-sorcerer",
    name_ru: "Возвышенный колдун",
    kind: "leader",
    profiles: [
      {
        id: "leader",
        name_ru: "Возвышенный колдун",
        stats: { M: '6"', T: 4, Sv: "3+", W: 5, Ld: "6+", OC: 1, Inv: "4+" },
      },
    ],
    ranged: [
      {
        id: "es-astral-blast",
        name_ru: "Astral Blast",
        range: '18"',
        attacks: "D6",
        skill: "2+",
        strength: "6",
        ap: "-2",
        damage: "D3",
        type_tags: ["BLAST", "DEVASTATING WOUNDS", "PSYCHIC"],
      },
      {
        id: "es-inferno-bolt-pistol",
        name_ru: "Inferno bolt pistol",
        range: '12"',
        attacks: "1",
        skill: "2+",
        strength: "4",
        ap: "-1",
        damage: "1",
        type_tags: ["PISTOL"],
      },
    ],
    melee: [
      {
        id: "es-force-weapon",
        name_ru: "Force weapon",
        range: "Ближний бой",
        attacks: "5",
        skill: "2+",
        strength: "6",
        ap: "-1",
        damage: "D3",
        type_tags: ["PSYCHIC"],
      },
      {
        id: "es-prosperine-khopesh",
        name_ru: "Prosperine khopesh",
        range: "Ближний бой",
        attacks: "4",
        skill: "2+",
        strength: "5",
        ap: "-2",
        damage: "2",
      },
    ],
    abilities: [
      { name_ru: "CORE", text_ru: "Leader." },
      { name_ru: "FACTION", text_ru: "Cabal of Sorcerers." },
      {
        name_ru: "Arcane Shield [Psychic]",
        text_ru:
          "Пока эта модель is leading отряд, модели в этом отряде имеют 4+ invulnerable save.",
      },
      {
        name_ru: "Rebind Rubricae [Psychic]",
        text_ru:
          "В вашу Command phase, если эта модель is leading отряд, вы можете бросить один D6: " +
          "на 1 этот отряд suffers D3 mortal wounds; " +
          "на 2–5 вы можете вернуть 1 уничтоженную Bodyguard model в этот отряд; " +
          "на 6 вы можете вернуть до 2 уничтоженных Bodyguard models в этот отряд.",
      },
      {
        name_ru: "Wargear options",
        text_ru: "This model can be equipped with 1 Prosperine khopesh.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru: "INFANTRY, CHARACTER, GRENADES, PSYKER, CHAOS, TZEENTCH, EXALTED SORCERER.",
      },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },

  // -------------------- EXALTED SORCERER ON DISC (LEADER) --------------------
  {
    id: "exalted-sorcerer-disc",
    name_ru: "Возвышенный колдун на диске",
    kind: "leader",
    profiles: [
      {
        id: "leader",
        name_ru: "Возвышенный колдун на диске Тзинча",
        stats: { M: '10"', T: 4, Sv: "3+", W: 6, Ld: "6+", OC: 2, Inv: "4+" },
      },
    ],
    ranged: [
      {
        id: "esd-arcane-fire",
        name_ru: "Arcane Fire",
        range: '18"',
        attacks: "D6",
        skill: "—",
        strength: "6",
        ap: "-2",
        damage: "D3",
        type_tags: ["IGNORES COVER", "PSYCHIC", "TORRENT"],
      },
      {
        id: "esd-inferno-bolt-pistol",
        name_ru: "Inferno bolt pistol",
        range: '12"',
        attacks: "1",
        skill: "2+",
        strength: "4",
        ap: "-1",
        damage: "1",
        type_tags: ["PISTOL"],
      },
    ],
    melee: [
      {
        id: "esd-force-weapon",
        name_ru: "Force weapon",
        range: "Ближний бой",
        attacks: "5",
        skill: "2+",
        strength: "6",
        ap: "-1",
        damage: "D3",
        type_tags: ["PSYCHIC"],
      },
      {
        id: "esd-prosperine-khopesh",
        name_ru: "Prosperine khopesh",
        range: "Ближний бой",
        attacks: "4",
        skill: "2+",
        strength: "5",
        ap: "-2",
        damage: "2",
      },
    ],
    abilities: [
      { name_ru: "CORE", text_ru: "Leader." },
      { name_ru: "FACTION", text_ru: "Cabal of Sorcerers." },
      {
        name_ru: "Illusions of Tzeentch [Psychic]",
        text_ru:
          "Пока эта модель is leading отряд, этот отряд может быть выбран целью ranged attack " +
          "только если атакующая модель находится within 18\".",
      },
      {
        name_ru: "Binding Tendrils [Psychic]",
        text_ru:
          "В вашу Shooting phase, после того как эта модель has shot, выберите один вражеский отряд INFANTRY, " +
          "который был hit одним или несколькими из этих атак, сделанных оружием Arcane Fire. " +
          "До начала вашего следующего хода этот отряд — ensnared. " +
          "Пока отряд ensnared, вычтите 2\" из его Move characteristic и вычтите 2 из Charge rolls, сделанных для него.",
      },
      {
        name_ru: "Wargear options",
        text_ru: "This model can be equipped with 1 Prosperine khopesh.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru: "INFANTRY, MOUNTED, CHARACTER, FLY, GRENADES, PSYKER, CHAOS, TZEENTCH, EXALTED SORCERER.",
      },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },


  // -------------------- SCARAB OCCULT TERMINATORS --------------------
  {
    id: "scarabs",
    name_ru: "Скараб-оккульт терминаторы",
    kind: "unit",
    profiles: [
      {
        id: "sot",
        name_ru: "Scarab Occult Terminator",
        stats: { M: '5"', T: 5, Sv: "2+", W: 3, Ld: "7+", OC: 1, Inv: "4+" },
      },
      {
        id: "sot-sorc",
        name_ru: "Scarab Occult Sorcerer",
        stats: { M: '5"', T: 5, Sv: "2+", W: 4, Ld: "6+", OC: 1, Inv: "4+" },
      },
    ],
    ranged: [
      {
        id: "inferno-combi-bolter",
        name_ru: "Inferno combi-bolter",
        range: '24"',
        attacks: "2",
        skill: "3+",
        strength: "4",
        ap: "-2",
        damage: "1",
        type_tags: ["RAPID FIRE 2"],
      },
      {
        id: "heavy-warpflamer",
        name_ru: "Heavy warpflamer",
        range: '12"',
        attacks: "D6",
        skill: "—",
        strength: "5",
        ap: "-2",
        damage: "1",
        type_tags: ["IGNORES COVER", "TORRENT"],
      },
      {
        id: "hellfyre-missile-rack",
        name_ru: "Hellfyre missile rack",
        range: '36"',
        attacks: "2",
        skill: "3+",
        strength: "10",
        ap: "-2",
        damage: "3",
      },
      {
        id: "malefic-curse",
        name_ru: "Malefic Curse",
        range: '24"',
        attacks: "3",
        skill: "3+",
        strength: "4",
        ap: "-3",
        damage: "1",
        type_tags: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS", "PSYCHIC"],
      },
      {
        id: "soulreaper",
        name_ru: "Soulreaper cannon",
        range: '24"',
        attacks: "6",
        skill: "3+",
        strength: "6",
        ap: "-2",
        damage: "1",
        type_tags: ["DEVASTATING WOUNDS"],
      },
    ],
    melee: [
      {
        id: "sot-force-weapon",
        name_ru: "Force weapon",
        range: "Ближний бой",
        attacks: "4",
        skill: "3+",
        strength: "6",
        ap: "-1",
        damage: "D3",
        type_tags: ["PSYCHIC"],
      },
      {
        id: "prosperine-khopesh",
        name_ru: "Prosperine khopesh",
        range: "Ближний бой",
        attacks: "3",
        skill: "3+",
        strength: "5",
        ap: "-2",
        damage: "2",
      },
    ],

    wargearSlots: [
      // --- Терминаторы: всегда khopesh (скрыто, чтобы считалось ×N)
      {
        id: "sot-melee",
        title_ru: "Khopesh (Терминаторы)",
        label_ru: "Prosperine khopesh (терминаторы)",
        profileId: "sot",
        slotType: "perModel",
        defaultWeaponId: "prosperine-khopesh",
        options: [],
        hidden: true,
      },

      // --- Терминаторы: combi-bolter -> (per 5 моделей в юните) heavy warpflamer / soulreaper
      {
        id: "sot-ranged-main",
        title_ru: "Основное оружие (Терминаторы)",
        label_ru: "Inferno combi-bolter (замены)",
        profileId: "sot",
        slotType: "perModel",
        defaultWeaponId: "inferno-combi-bolter",
        options: ["heavy-warpflamer", "soulreaper"],
        replaceLimit: { kind: "perXModels", per: 5, n: 1, scope: "unit" },
      },

      // --- Терминаторы: (per 5 моделей в юните) 1 hellfyre missile rack (аддон, не замена)
      {
        id: "sot-missile",
        title_ru: "Ракетная установка (Терминаторы)",
        label_ru: "Hellfyre missile rack",
        profileId: "sot",
        slotType: "addon",
        defaultWeaponId: NONE_WEAPON_ID,
        options: ["hellfyre-missile-rack"],
        replaceLimit: { kind: "perXModels", per: 5, n: 1, scope: "unit" },
      },

      // --- Колдун: Malefic Curse всегда (скрыто)
      {
        id: "sot-sorc-psychic",
        title_ru: "Психическая атака (Колдун)",
        label_ru: "Malefic Curse",
        profileId: "sot-sorc",
        slotType: "perModel",
        pool: { scope: "profile", n: 1 },
        defaultWeaponId: "malefic-curse",
        options: [],
        hidden: true,
      },

      // --- Колдун: Force weapon всегда (скрыто)
      {
        id: "sot-sorc-melee",
        title_ru: "Ближний бой (Колдун)",
        label_ru: "Force weapon",
        profileId: "sot-sorc",
        slotType: "perModel",
        pool: { scope: "profile", n: 1 },
        defaultWeaponId: "sot-force-weapon",
        options: [],
        hidden: true,
      },

      // --- Колдун: combi-bolter может быть заменён на khopesh (как в твоём тексте)
      {
        id: "sot-sorc-ranged",
        title_ru: "Замена оружия (Колдун)",
        label_ru: "Inferno combi-bolter → Prosperine khopesh",
        profileId: "sot-sorc",
        slotType: "perModel",
        pool: { scope: "profile", n: 1 },
        defaultWeaponId: "inferno-combi-bolter",
        options: ["prosperine-khopesh"],
        replaceLimit: { kind: "fixed", n: 1 },
        optionMax: { "prosperine-khopesh": 1 },
      },
    ],

    abilities: [
      { name_ru: "CORE", text_ru: "Deep Strike." },
      { name_ru: "FACTION", text_ru: "Cabal of Sorcerers (Scarab Occult Sorcerer only)." },
      {
        name_ru: "Rites of Coalescence",
        text_ru:
          "Пока этот отряд содержит одну или несколько моделей PSYCHER, каждый раз, когда атака нацелена (targets) на этот отряд, вычтите 1 из Wound roll.",
      },
      {
        name_ru: "Wargear options (сводка)",
        text_ru:
          "• Sorcerer: inferno combi-bolter can be replaced with 1 Prosperine khopesh.\n" +
          "• For every 5 models in this unit: 1 Terminator’s inferno combi-bolter can be replaced with 1 heavy warpflamer or 1 soulreaper cannon.\n" +
          "• For every 5 models in this unit: 1 Terminator can be equipped with 1 hellfyre missile rack.",
      },
      {
        name_ru: "Ключевые слова",
        text_ru:
          "ALL MODELS: INFANTRY, TERMINATOR, CHAOS, TZEENTCH, RUBRICAE, SCARAB OCCULT.\n" +
          "SCARAB OCCULT SORCERER ONLY: PSYKER.",
      },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },

  // -------------------- TZAANGORS --------------------
  {
    id: "tzaangors",
    name_ru: "Тзаангоры",
    kind: "unit",
    profiles: [
      {
        id: "tzaangor",
        name_ru: "Tzaangor",
        stats: { M: '6"', T: 4, Sv: "6+", W: 1, Ld: "7+", OC: 1, Inv: "6+" },
      },
    ],
    ranged: [
      {
        id: "autopistol",
        name_ru: "Autopistol",
        range: '12"',
        attacks: "1",
        skill: "4+",
        strength: "3",
        ap: "0",
        damage: "1",
        type_tags: ["PISTOL"],
      },
    ],
    melee: [
      {
        id: "chainsword",
        name_ru: "Chainsword",
        range: "Ближний бой",
        attacks: "3",
        skill: "4+",
        strength: "4",
        ap: "0",
        damage: "1",
      },
      {
        id: "tzaangor-blades",
        name_ru: "Tzaangor blades",
        range: "Ближний бой",
        attacks: "2",
        skill: "4+",
        strength: "5",
        ap: "0",
        damage: "1",
      },
    ],

    wargearSlots: [
      // Любое число: blades -> (autopistol + chainsword)
      // Делаем контролируемой замену melee на chainsword, а autopistol добавляем линком.
      {
        id: "tz-melee",
        title_ru: "Ближний бой (замены)",
        label_ru: "Tzaangor blades → Chainsword (+ Autopistol)",
        profileId: "tzaangor",
        slotType: "perModel",
        defaultWeaponId: "tzaangor-blades",
        options: ["chainsword"],
        link: [{ option: "chainsword", slotId: "tz-ranged", weaponId: "autopistol" }],
      },
      {
        id: "tz-ranged",
        title_ru: "Пистолеты (скрыто)",
        label_ru: "Autopistol (linked)",
        profileId: "tzaangor",
        slotType: "perModel",
        defaultWeaponId: NONE_WEAPON_ID,
        options: ["autopistol"],
        hidden: true,
      },

      // Brayhorn (макс 1)
      {
        id: "tz-brayhorn",
        title_ru: "Brayhorn",
        label_ru: "Brayhorn",
        profileId: "tzaangor",
        slotType: "addon",
        pool: { scope: "unit", n: 1 },
        defaultWeaponId: NONE_WEAPON_ID,
        options: ["brayhorn"],
        replaceLimit: { kind: "fixed", n: 1 },
        optionMax: { brayhorn: 1 },
      },

      // Herd banner (макс 1)
      {
        id: "tz-banner",
        title_ru: "Herd banner",
        label_ru: "Herd banner",
        profileId: "tzaangor",
        slotType: "addon",
        pool: { scope: "unit", n: 1 },
        defaultWeaponId: NONE_WEAPON_ID,
        options: ["herd-banner"],
        replaceLimit: { kind: "fixed", n: 1 },
        optionMax: { "herd-banner": 1 },
      },
    ],

    abilities: [
      { name_ru: "CORE", text_ru: "Scouts 6\"." },
      {
        name_ru: "Ambushing Hunters",
        text_ru:
           "В конце хода вашего оппонента, если этот отряд находится более чем в 6 инчах по горизонтали от всех вражеских отрядов, вы можете убрать этот отряд с поля боя и поместить его в Strategic Reserves.",
      },
      {
        name_ru: "Wargear abilities — Brayhorn",
        text_ru: "Вы можете перебрасывать броски Advance и Charge, сделанные для отряда носителя.",
      },
      {
        name_ru: "Wargear abilities — Herd Banner",
        text_ru:
          "Пока отряд носителя находится в пределах одного или нескольких objective markers, которые вы контролируете, улучшите характеристику Leadership моделей в отряде носителя на 1.",
      },
      { name_ru: "Ключевые слова", text_ru: "INFANTRY, CHAOS, TZEENTCH, MUTANT, TZAANGORS." },
      { name_ru: "Ключевые слова фракции", text_ru: "THOUSAND SONS." },
    ],
  },
];

export const datasheetById: Record<string, Datasheet> = Object.fromEntries(
  datasheets.map((d) => [d.id, d]),
);
