// src/domain/types.ts

// ---- базовые типы ----

export type Statline = {
  M: string;      // '6"'
  T: number;      // 4
  Sv: string;     // '3+'
  W: number;      // 2
  Ld: string;     // '7+'
  OC: number;     // 2
  Inv?: string;   // '5+' (если есть)
};

export type ModelProfile = {
  id: string;       // 'rubric' | 'aspiring' | ...
  name_ru: string;  // 'Рубрик-марин'
  stats: Statline;
};

export type Ability = {
  name_ru: string;
  text_ru: string;
};

// ---- оружие / варгир ----

export type Weapon = {
  id: WeaponId;
  name_ru: string;
  range: string;
  attacks: string;
  skill: string;     // "3+" или "—"
  strength: string;
  ap: string;
  damage: string;
  type_tags?: string[];
};

export type WeaponId = string;

export type ReplaceLimit =
  | { kind: "all" } // можно заменить любое число моделей в пуле
  | { kind: "fixed"; n: number } // можно заменить ровно до n
  | { kind: "perXModels"; per: number; n: number; scope: "unit" | "profile" }; // n на каждые per моделей

export type WargearSlot = {
  id: string;
  title_ru?: string;
  profileId: string;
  label_ru: string;

  // оружие "по умолчанию" (остаток уйдёт сюда)
  // можно использовать "__none__" как "нет предмета"
  defaultWeaponId: WeaponId;

  // варианты, которые можно набрать счётчиками (замены/добавки)
  options: WeaponId[];

  slotType: "perModel" | "addon";

  // сколько моделей участвует в слоте:
  // - если n задан, это фиксированное число
  // - иначе зависит от scope (profile или unit)
  pool?: { scope: "profile" | "unit"; n?: number };

  // лимит на СУММУ выбранных options
  replaceLimit?: ReplaceLimit;

  // лимиты на конкретную опцию (например soulreaper максимум 1)
  optionMax?: Partial<Record<WeaponId, number>>;

  // скрыть слот в редакторе (но он может быть нужен для подсчёта оружия)
  hidden?: boolean;

  // "связи": при изменении конкретной опции в этом слоте
  // синхронно меняем ещё одно оружие в другом слоте (например Chainsword <-> Autopistol)
  link?: Array<{ option: WeaponId; slotId: string; weaponId: WeaponId }>;
};


// ---- datasheet / армия ----

export type Datasheet = {
  id: string;
  name_ru: string;
  kind: "unit" | "leader";

  profiles: ModelProfile[];

  ranged?: Weapon[];
  melee?: Weapon[];

  abilities?: Ability[];

  wargearSlots?: WargearSlot[];
};

export type ArmyEntry = {
  id: string;
  unitId: string;
  leaderId?: string;

  // обязательно для переключалок:
  profileCounts: Record<string, number>;

  note_ru?: string;
};
