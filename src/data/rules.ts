export type Ritual = {
  id: string;
  name_ru: string;
  warp_charge: number;
  text_ru: string;
};

export type Enhancement = {
  id: string;
  name_ru: string;
  pts: number;
  text_ru: string;
};

export type Stratagem = {
  id: string;
  name_ru: string;
  cp: number;
  kind_ru: string;
  when_ru: string;
  target_ru: string;
  effect_ru: string;
};

export const factionRule = {
  title_ru: "Правило фракции: Cabal of Sorcerers",
  intro_ru:
    'Если Фракция вашей армии — THOUSAND SONS, в начале вашей фазы стрельбы (Shooting phase) одна или несколько моделей из вашей армии с этой способностью могут попытаться выполнить (attempt) Ритуалы (Rituals) из списка ниже.',
  how_ru: [
    "Для этого выберите одну модель из вашей армии с этой способностью, которая ещё не пыталась выполнить Ритуал в этот ход, и выберите один Ритуал, который ни одна модель из вашей армии ещё не пыталась проявить (manifest) в этот ход.",
    "Затем выполните Psychic test для этой модели, следуя последовательности ниже.",
  ],
  psychic_test_sequence_ru: [
    "Бросьте 2D6.",
    "Channel the Warp (опционально).",
    "Затем, если при выполнении этого теста выпало одно или несколько doubles или triples, отряд (unit) этой модели получает D3 mortal wounds.",
    "Если эта модель не уничтожена, суммарный результат всех кубиков, брошенных при выполнении этого теста, — это результат Psychic test. Если он равен или превышает значение Warp Charge выбранного Ритуала, эта модель проявляет (manifests) этот Ритуал, и вы разрешаете его эффекты.",
  ],
};

export const rituals: Ritual[] = [
  {
    id: "destinys-ruin",
    name_ru: "Destiny’s Ruin (PSYCHIC)",
    warp_charge: 5,
    text_ru:
      'Выберите один вражеский отряд в пределах 24" от проявляющей модели и visible для неё. До конца фазы, каждый раз, когда модель THOUSAND SONS или SCINTILLATING LEGIONS из вашей армии совершает атаку, нацеленную на этот отряд, перебросьте Hit roll of 1. Если результат Psychic test для этого Ритуала был 10+, вы можете перебрасывать Hit roll вместо этого.',
  },
  {
    id: "temporal-surge",
    name_ru: "Temporal Surge (PSYCHIC)",
    warp_charge: 6,
    text_ru:
      'Выберите один дружественный отряд THOUSAND SONS или SCINTILLATING LEGIONS, который не находится в Engagement Range одной или нескольких вражеских единиц и находится в пределах 24" от проявляющей модели и visible для неё. Этот отряд может выполнить Normal move до D6". Если результат Psychic test для этого Ритуала был 10+, этот отряд может выполнить Normal move до 6" вместо этого. В любом случае, до конца хода этот отряд не может declare a charge.',
  },
  {
    id: "doombolt",
    name_ru: "Doombolt (PSYCHIC)",
    warp_charge: 7,
    text_ru:
      'Выберите один вражеский отряд в пределах 24" от проявляющей модели и visible для неё (исключая отряды со способностью Lone Operative, которые не являются частью Attached unit и не находятся в пределах 12" от проявляющей модели); этот отряд получает D3 mortal wounds. Если результат Psychic test для этого Ритуала был 11+, этот отряд получает D3+3 mortal wounds вместо этого.',
  },
  {
    id: "twist-of-fate",
    name_ru: "Twist of Fate (PSYCHIC)",
    warp_charge: 9,
    text_ru:
      'Выберите один вражеский отряд в пределах 24" от проявляющей модели и visible для неё. До конца фазы, каждый раз, когда модель THOUSAND SONS или SCINTILLATING LEGIONS из вашей армии совершает атаку, нацеленную на этот отряд, улучшите характеристику Armour Penetration (AP) этой атаки на 1. Если результат Psychic test для этого Ритуала был 12+, улучшите характеристику Armour Penetration (AP) этой атаки на 2 вместо этого.',
  },
];

export const detachmentRule = {
  title_ru: "Правило детачмента: Kindred Sorcery",
  text_ru:
    "В вашу Command phase вы можете выбрать одну из способностей ниже; она действует до начала вашей следующей Command phase. Каждую из этих способностей можно выбрать только один раз за битву.",
  options_ru: [
    {
      name_ru: "Imbued Manifestation",
      text_ru:
        'Добавьте 6" к характеристике Range дальнобойного Psychic оружия, которым экипированы модели THOUSAND SONS из вашей армии.',
    },
    {
      name_ru: "Psychic Maelstrom",
      text_ru:
        "Каждый раз, когда модель THOUSAND SONS из вашей армии совершает атаку оружием Psychic, добавьте 1 к Wound roll.",
    },
    {
      name_ru: "Wrath of the Immaterium",
      text_ru:
        "Psychic оружие, которым экипированы модели THOUSAND SONS из вашей армии, имеет способность [DEVASTATING WOUNDS].",
    },
  ],
};

export const enhancements: Enhancement[] = [
  {
    id: "lord-of-forbidden-lore",
    name_ru: "Lord of Forbidden Lore",
    pts: 20,
    text_ru:
      'Только модель THOUSAND SONS. Каждый раз, когда носитель проявляет (manifests) Ритуал, при разрешении этого Ритуала добавьте 6" к его дальности (range).',
  },
  {
    id: "incandaeum",
    name_ru: "Incandaeum",
    pts: 15,
    text_ru:
      "Только модель EXALTED SORCERER. Один раз за битву, когда вы выбираете Ритуал для попытки носителя, вы можете выбрать Doombolt, даже если модель из вашей армии уже пыталась проявить (manifest) этот Ритуал в этой фазе.",
  },
  {
    id: "umbralefic-crystal",
    name_ru: "Umbralefic Crystal",
    pts: 20,
    text_ru:
      'Только модель THOUSAND SONS. Один раз за битву, в вашу Command phase, если отряд носителя не находится в Engagement Range одной или нескольких вражеских единиц, вы можете убрать этот отряд с поля боя и поместить его в Strategic Reserves. В шаг Reinforcements вашей следующей Movement phase выставьте этот отряд обратно где угодно на поле боя так, чтобы он находился более чем в 9" по горизонтали от всех вражеских отрядов.',
  },
  {
    id: "eldritch-vortex-etaph",
    name_ru: "Eldritch Vortex of E’taph",
    pts: 35,
    text_ru:
      "Только модель THOUSAND SONS. Добавьте 1 к характеристикам Strength и Damage Psychic оружия, которым экипирован носитель.",
  },
];

export const stratagems: Stratagem[] = [
  {
    id: "psychic-dominion",
    name_ru: "Psychic Dominion",
    cp: 1,
    kind_ru: "GRAND COVEN — EPIC DEED STRATAGEM",
    when_ru:
      "Любая фаза (Any phase), сразу после того как вражеский отряд выбрал свои цели (has selected its targets).",
    target_ru:
      "Один отряд THOUSAND SONS из вашей армии, который был выбран целью одной или нескольких атак атакующего отряда (was selected as the target of one or more of the attacking unit’s attacks).",
    effect_ru:
      "До конца фазы (Until the end of the phase) Psychic weapons, которым экипированы модели в атакующем отряде, имеют способность [HAZARDOUS], а модели в вашем отряде имеют Feel No Pain 4+ против Psychic Attacks.",
  },
  {
    id: "desecration-of-worlds",
    name_ru: "Desecration of Worlds",
    cp: 1,
    kind_ru: "GRAND COVEN — EPIC DEED STRATAGEM",
    when_ru: "Ваша Command phase.",
    target_ru:
      "Один отряд THOUSAND SONS PSYKER из вашей армии в пределах objective marker, который вы контролируете (within range of an objective marker you control).",
    effect_ru:
      "Этот objective marker остаётся под вашим контролем до тех пор, пока Level of Control вашего оппонента над этим objective marker не станет больше вашего в конце фазы (at the end of a phase).",
  },
  {
    id: "destined-by-fate",
    name_ru: "Destined by Fate",
    cp: 1,
    kind_ru: "GRAND COVEN — EPIC DEED STRATAGEM",
    when_ru:
      "Любая фаза (Any phase), сразу после того как saving throw провален для модели THOUSAND SONS PSYKER из вашей армии. Если вы используете fast dice rolling, эту стратагему всё равно можно использовать после броска нескольких saving throws одновременно.",
    target_ru: "Та PSYKER-модель.",
    effect_ru:
      "Измените характеристику Damage этой атаки на 0. Если вы используете fast dice rolling, выберите одну из тех атак, по которым был провален saving throw.",
  },
  {
    id: "arcane-focus",
    name_ru: "Arcane Focus",
    cp: 1,
    kind_ru: "GRAND COVEN — EPIC DEED STRATAGEM",
    when_ru:
      "Ваша Shooting phase, сразу после того как вы выполнили Psychic test для модели THOUSAND SONS из вашей армии, которая Channelled the Warp (до разрешения этого Ритуала) (before resolving that Ritual).",
    target_ru: "Та модель THOUSAND SONS.",
    effect_ru:
      "Перебросьте все D6, брошенные для этого Psychic test, включая дополнительный D6 за Channelling the Warp.",
  },
  {
    id: "egotistical-power",
    name_ru: "Egotistical Power",
    cp: 1,
    kind_ru: "GRAND COVEN — STRATEGIC PLOY STRATAGEM",
    when_ru: "Ваша Command phase.",
    target_ru: "Один отряд THOUSAND SONS PSYKER из вашей армии.",
    effect_ru:
      "Выберите одну способность: Imbued Manifestation, Psychic Maelstrom или Wrath of the Immaterium. До начала вашей следующей Command phase эта способность применяется к вашему отряду вместо любой другой способности Kindred Sorcery, даже если вы уже выбирали эту способность в этой битве (even if you have already selected that ability this battle).",
  },
  {
    id: "devastating-sorcery",
    name_ru: "Devastating Sorcery",
    cp: 2,
    kind_ru: "GRAND COVEN — BATTLE TACTIC STRATAGEM",
    when_ru: "Ваша Shooting phase.",
    target_ru:
      "Один отряд THOUSAND SONS PSYKER из вашей армии, который ещё не был выбран для стрельбы в этой фазе (has not been selected to shoot this phase).",
    effect_ru:
      'До конца фазы добавьте 9" к характеристике Range Psychic weapons, которым экипированы модели в вашем отряде; и каждый раз, когда модель в вашем отряде совершает атаку Psychic weapon, вы можете перебросить Hit roll и вы можете перебросить Wound roll.',
  },
];

export const coreStratagems: Stratagem[] = [
  {
    id: "core-command-re-roll",
    name_ru: "Command Re-roll",
    cp: 1,
    kind_ru: "CORE — BATTLE TACTIC STRATAGEM",
    when_ru:
      "Любая фаза, сразу после того как вы сделали Advance roll, Charge roll, Desperate Escape test или Hazardous test для отряда из вашей армии; либо Hit roll, Wound roll, Damage roll или saving throw для модели в этом отряде; либо бросок, чтобы определить число атак, сделанных оружием, которым экипирована модель в этом отряде. Если вы используете fast dice rolling, эту стратагему всё равно можно использовать после броска нескольких бросков или saving throws одновременно.",
    target_ru: "Тот отряд или модель из вашей армии.",
    effect_ru:
      "Перебросьте (re-roll) этот бросок, test или saving throw. Если вы используете fast dice rolling, выберите один из этих бросков или saving throws для переброса.",
  },
  {
    id: "core-rapid-ingress",
    name_ru: "Rapid Ingress",
    cp: 1,
    kind_ru: "CORE — STRATEGIC PLOY STRATAGEM",
    when_ru: "Конец Movement phase вашего оппонента.",
    target_ru: "Один отряд из вашей армии, который находится в Reserves.",
    effect_ru:
      "Ваш отряд может прибыть на поле боя (arrive on the battlefield) так, как если бы это был шаг Reinforcements вашей Movement phase, и если каждая модель в этом отряде имеет способность Deep Strike, вы можете выставить этот отряд так, как описано в способности Deep Strike (даже несмотря на то, что это не ваша Movement phase).\n\nRESTRICTIONS: Вы не можете использовать эту стратагему, чтобы позволить отряду прибыть на поле боя в тот battle round, в котором он обычно не мог бы этого сделать.",
  },
  {
    id: "core-counter-offensive",
    name_ru: "Counter-offensive",
    cp: 2,
    kind_ru: "CORE — STRATEGIC PLOY STRATAGEM",
    when_ru:
      "Fight phase, сразу после того как вражеский отряд отыграл (has fought).",
    target_ru:
      "Один отряд из вашей армии, который находится в Engagement Range одного или нескольких вражеских отрядов и который ещё не был выбран, чтобы сражаться в этой фазе (has not already been selected to fight this phase).",
    effect_ru: "Ваш отряд сражается следующим (Your unit fights next).",
  },
  {
    id: "core-fire-overwatch",
    name_ru: "Fire Overwatch",
    cp: 1,
    kind_ru: "CORE — STRATEGIC PLOY STRATAGEM",
    when_ru:
      "Movement phase или Charge phase вашего оппонента, сразу после того как вражеский отряд был выставлен (is set up) или когда вражеский отряд начинает или заканчивает Normal, Advance или Fall Back move, либо объявляет charge.",
    target_ru:
      'Один отряд из вашей армии, который находится в 24" от этого вражеского отряда и который имел бы право стрелять по нему, если бы это была ваша Shooting phase.',
    effect_ru:
      "Если этот вражеский отряд visible для вашего отряда, ваш отряд может стрелять по нему так, как если бы это была ваша Shooting phase.\n\nRESTRICTIONS: Вы не можете выбрать TITANIC отряд целью этой стратагемы. До конца фазы, каждый раз, когда модель в вашем отряде совершает ranged attack, требуется немодифицированный Hit roll 6, чтобы засчитать попадание, вне зависимости от Ballistic Skill оружия или любых модификаторов. Эту стратагему можно использовать только один раз за ход (once per turn).",
  },
  {
    id: "core-epic-challenge",
    name_ru: "Epic Challenge",
    cp: 1,
    kind_ru: "CORE — EPIC DEED STRATAGEM",
    when_ru:
      "Fight phase, когда CHARACTER отряд из вашей армии, который находится в Engagement Range одного или нескольких Attached units, выбран чтобы сражаться (is selected to fight).",
    target_ru: "Одна CHARACTER модель в вашем отряде.",
    effect_ru:
      "До конца фазы все атаки ближнего боя (melee attacks), сделанные этой моделью, имеют способность [PRECISION].",
  },
  {
    id: "core-insane-bravery",
    name_ru: "Insane Bravery",
    cp: 1,
    kind_ru: "CORE — EPIC DEED STRATAGEM",
    when_ru:
      "Battle-shock step вашей Command phase, прямо перед тем как вы сделаете Battle-shock test для отряда из вашей армии.",
    target_ru: "Тот отряд из вашей армии.",
    effect_ru:
      "Ваш отряд автоматически проходит (automatically passes) этот Battle-shock test.\n\nRESTRICTIONS: Вы не можете использовать эту стратагему более одного раза за битву (more than once per battle).",
  },
  {
    id: "core-go-to-ground",
    name_ru: "Go to Ground",
    cp: 1,
    kind_ru: "CORE — BATTLE TACTIC STRATAGEM",
    when_ru:
      "Shooting phase вашего оппонента, сразу после того как вражеский отряд выбрал свои цели (has selected its targets).",
    target_ru:
      "Один INFANTRY отряд из вашей армии, который был выбран целью одной или нескольких атак атакующего отряда (was selected as the target of one or more of the attacking unit’s attacks).",
    effect_ru:
      "До конца фазы все модели в вашем отряде имеют 6+ invulnerable save и имеют Benefit of Cover.",
  },
  {
    id: "core-smokescreen",
    name_ru: "Smokescreen",
    cp: 1,
    kind_ru: "CORE — WARGEAR STRATAGEM",
    when_ru:
      "Shooting phase вашего оппонента, сразу после того как вражеский отряд выбрал свои цели (has selected its targets).",
    target_ru:
      "Один SMOKE отряд из вашей армии, который был выбран целью одной или нескольких атак атакующего отряда (was selected as the target of one or more of the attacking unit’s attacks).",
    effect_ru:
      "До конца фазы все модели в вашем отряде имеют Benefit of Cover и способность Stealth.",
  },
  {
    id: "core-grenade",
    name_ru: "Grenade",
    cp: 1,
    kind_ru: "CORE — WARGEAR STRATAGEM",
    when_ru: "Ваша Shooting phase.",
    target_ru:
      "Один GRENADES отряд из вашей армии (исключая отряды, которые Advanced, Fell Back или have shot this turn), который не находится в Engagement Range одного или нескольких вражеских отрядов.",
    effect_ru:
      'Выберите одну GRENADES модель в вашем отряде и один вражеский отряд, который не находится в Engagement Range каких-либо отрядов из вашей армии и находится в 8" и visible для вашей GRENADES модели. Бросьте шесть D6: за каждую 4+ этот вражеский отряд получает 1 mortal wound.',
  },
  {
    id: "core-tank-shock",
    name_ru: "Tank Shock",
    cp: 1,
    kind_ru: "CORE — STRATEGIC PLOY STRATAGEM",
    when_ru:
      "Ваша Charge phase, сразу после того как VEHICLE отряд из вашей армии завершил Charge move.",
    target_ru: "Тот VEHICLE отряд.",
    effect_ru:
      "Выберите один вражеский отряд в Engagement Range вашего отряда и выберите одну VEHICLE модель в вашем отряде, которая находится в Engagement Range этого вражеского отряда. Бросьте число D6, равное характеристике Toughness выбранной VEHICLE модели. За каждую 5+ этот вражеский отряд получает 1 mortal wound (до максимума 6 mortal wounds).",
  },
  {
    id: "core-heroic-intervention",
    name_ru: "Heroic Intervention",
    cp: 1,
    kind_ru: "CORE — STRATEGIC PLOY STRATAGEM",
    when_ru:
      "Charge phase вашего оппонента, сразу после того как вражеский отряд завершил Charge move.",
    target_ru:
      "Один отряд из вашей армии, который находится в 6\" от этого вражеского отряда и который имел бы право объявить charge против этого вражеского отряда, если бы это была ваша Charge phase.",
    effect_ru:
      "Ваш отряд теперь объявляет charge, который нацелен только на этот вражеский отряд, и вы разрешаете этот charge так, как если бы это была ваша Charge phase.\n\nRESTRICTIONS: Вы можете выбрать VEHICLE отряд из вашей армии только если он является WALKER. Обратите внимание: даже если этот charge успешен, ваш отряд не получает any Charge bonus в этот ход.",
  },
];
