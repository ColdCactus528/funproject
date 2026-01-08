import type { Datasheet, WeaponId, WargearSlot } from "./types";

export const NONE_WEAPON_ID: WeaponId = "__none__";

export type LoadoutState = Record<string, Record<WeaponId, number>>;

function clampInt(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function totalModels(profileCounts: Record<string, number>) {
  return Object.values(profileCounts).reduce((a, b) => a + (b ?? 0), 0);
}

export function slotPoolCount(slot: WargearSlot, profileCounts: Record<string, number>) {
  if (slot.pool?.n != null) return Math.max(0, slot.pool.n);
  const scope = slot.pool?.scope ?? "profile";
  if (scope === "unit") return totalModels(profileCounts);
  return Math.max(0, profileCounts[slot.profileId] ?? 0);
}

export function slotMaxReplacements(slot: WargearSlot, profileCounts: Record<string, number>) {
  const pool = slotPoolCount(slot, profileCounts);
  const lim = slot.replaceLimit ?? { kind: "all" as const };

  if (lim.kind === "all") return pool;
  if (lim.kind === "fixed") return Math.max(0, Math.min(pool, lim.n));

  // perXModels
  const base =
    lim.scope === "unit" ? totalModels(profileCounts) : (profileCounts[slot.profileId] ?? 0);
  const k = Math.floor(Math.max(0, base) / lim.per);
  return Math.max(0, Math.min(pool, k * lim.n));
}

export function initLoadout(datasheet: Datasheet, profileCounts: Record<string, number>): LoadoutState {
  const out: LoadoutState = {};
  const slots = datasheet.wargearSlots ?? [];

  for (const slot of slots) {
    const pool = slotPoolCount(slot, profileCounts);
    const st: Record<WeaponId, number> = {};
    st[slot.defaultWeaponId] = pool;

    for (const opt of slot.options) st[opt] = 0;
    out[slot.id] = st;
  }

  return normalizeLoadout(datasheet, profileCounts, out);
}

export function normalizeLoadout(
  datasheet: Datasheet,
  profileCounts: Record<string, number>,
  loadout: LoadoutState,
): LoadoutState {
  const next: LoadoutState = { ...loadout };
  const slots = datasheet.wargearSlots ?? [];

  for (const slot of slots) {
    const pool = slotPoolCount(slot, profileCounts);
    const maxRep = slotMaxReplacements(slot, profileCounts);

    const prevSlot = next[slot.id] ?? {};
    const st: Record<WeaponId, number> = { ...prevSlot };

    // гарантируем наличие ключей
    if (st[slot.defaultWeaponId] == null) st[slot.defaultWeaponId] = pool;
    for (const opt of slot.options) if (st[opt] == null) st[opt] = 0;

    // чистим/клампим опции
    for (const opt of slot.options) {
      const optMax = slot.optionMax?.[opt] ?? Number.POSITIVE_INFINITY;
      st[opt] = clampInt(Number(st[opt] ?? 0), 0, Math.min(pool, optMax));
    }

    // если сумма опций > maxRep — урезаем справа налево
    const opts = [...slot.options];
    const sumOpts = () => opts.reduce((s, o) => s + (st[o] ?? 0), 0);

    let sum = sumOpts();
    if (sum > maxRep) {
      let over = sum - maxRep;
      for (let i = opts.length - 1; i >= 0 && over > 0; i--) {
        const o = opts[i];
        const canCut = Math.min(st[o] ?? 0, over);
        st[o] = (st[o] ?? 0) - canCut;
        over -= canCut;
      }
    }

    // пересчитываем default как остаток
    sum = sumOpts();
    const def = pool - sum;
    st[slot.defaultWeaponId] = Math.max(0, def);

    next[slot.id] = st;
  }

  return next;
}
