import type { Datasheet, WeaponId, WargearSlot } from "../domain/types";
import {
  NONE_WEAPON_ID,
  normalizeLoadout,
  slotMaxReplacements,
  slotPoolCount,
  type LoadoutState,
} from "../domain/loadout";

function IconBtn(props: { disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick={props.onClick}
      className={[
        "w-9 h-9 rounded-xl border text-lg font-semibold",
        props.disabled
          ? "border-zinc-800 bg-zinc-950 text-zinc-700"
          : "border-zinc-700 bg-zinc-900/60 text-zinc-100 active:scale-[0.99]",
      ].join(" ")}
    >
      {props.children}
    </button>
  );
}

function weaponLabel(weaponNameById: (id: WeaponId) => string, id: WeaponId) {
  if (id === NONE_WEAPON_ID) return "—";
  return weaponNameById(id);
}

export function LoadoutEditor(props: {
  datasheet: Datasheet;
  profileCounts: Record<string, number>;
  loadout: LoadoutState;
  setLoadout: React.Dispatch<React.SetStateAction<LoadoutState>>;
  weaponNameById: (id: WeaponId) => string;
  profileNameById: (profileId: string) => string;
}) {
  const { datasheet, profileCounts, loadout, setLoadout, weaponNameById, profileNameById } = props;

  const slots = (datasheet.wargearSlots ?? []).filter((s) => !s.hidden && s.options.length > 0);
  if (!slots.length) return null;

  const applyLinked = (
    base: LoadoutState,
    link: { slotId: string; weaponId: WeaponId },
    delta: number,
  ) => {
    const lslot = (datasheet.wargearSlots ?? []).find((s) => s.id === link.slotId);
    if (!lslot) return base;

    const pool = slotPoolCount(lslot, profileCounts);
    const maxRep = slotMaxReplacements(lslot, profileCounts);
    const defId = lslot.defaultWeaponId;

    const next: LoadoutState = { ...base };
    const st: Record<WeaponId, number> = { ...(next[lslot.id] ?? {}) };

    // гарантируем
    if (st[defId] == null) st[defId] = pool;
    for (const opt of lslot.options) if (st[opt] == null) st[opt] = 0;

    const totalRep = lslot.options.reduce((s, o) => s + (st[o] ?? 0), 0);
    const cur = st[link.weaponId] ?? 0;
    const defCur = st[defId] ?? 0;

    if (delta > 0) {
      const optMax = lslot.optionMax?.[link.weaponId] ?? Number.POSITIVE_INFINITY;
      if (cur >= optMax) return base;
      if (totalRep >= maxRep) return base;
      if (defCur <= 0) return base;

      st[link.weaponId] = cur + 1;
      st[defId] = defCur - 1;
    } else {
      if (cur <= 0) return base;

      st[link.weaponId] = cur - 1;
      st[defId] = (defCur ?? 0) + 1;
    }

    next[lslot.id] = st;
    return next;
  };

  const changeOption = (slot: WargearSlot, optionId: WeaponId, delta: number) => {
    setLoadout((prev) => {
      const base = normalizeLoadout(datasheet, profileCounts, prev);

      const pool = slotPoolCount(slot, profileCounts);
      const maxRep = slotMaxReplacements(slot, profileCounts);

      const defId = slot.defaultWeaponId;
      const next: LoadoutState = { ...base };
      const st: Record<WeaponId, number> = { ...(next[slot.id] ?? {}) };

      // гарантируем
      if (st[defId] == null) st[defId] = pool;
      for (const opt of slot.options) if (st[opt] == null) st[opt] = 0;

      const totalRep = slot.options.reduce((s, o) => s + (st[o] ?? 0), 0);
      const cur = st[optionId] ?? 0;
      const defCur = st[defId] ?? 0;

      if (delta > 0) {
        const optMax = slot.optionMax?.[optionId] ?? Number.POSITIVE_INFINITY;
        if (cur >= optMax) return base;
        if (totalRep >= maxRep) return base;
        if (defCur <= 0) return base;

        st[optionId] = cur + 1;
        st[defId] = defCur - 1;

        // линкованные изменения (например +Autopistol вместе с +Chainsword)
        for (const l of slot.link ?? []) {
          if (l.option === optionId) {
            const tmp = { ...next, [slot.id]: st };
            const updated = applyLinked(tmp, { slotId: l.slotId, weaponId: l.weaponId }, +1);
            return normalizeLoadout(datasheet, profileCounts, updated);
          }
        }
      } else {
        if (cur <= 0) return base;

        st[optionId] = cur - 1;
        st[defId] = defCur + 1;

        for (const l of slot.link ?? []) {
          if (l.option === optionId) {
            const tmp = { ...next, [slot.id]: st };
            const updated = applyLinked(tmp, { slotId: l.slotId, weaponId: l.weaponId }, -1);
            return normalizeLoadout(datasheet, profileCounts, updated);
          }
        }
      }

      next[slot.id] = st;
      return normalizeLoadout(datasheet, profileCounts, next);
    });
  };

  return (
    <section className="space-y-2">
      <h3 className="text-zinc-100 font-semibold">Варгир</h3>

      <div className="space-y-3">
        {slots.map((slot) => {
          const pool = slotPoolCount(slot, profileCounts);
          const maxRep = slotMaxReplacements(slot, profileCounts);
          const st = loadout[slot.id] ?? {};
          const defId = slot.defaultWeaponId;
          const defCount = st[defId] ?? Math.max(0, pool);

          const totalRep = slot.options.reduce((s, o) => s + (st[o] ?? 0), 0);

          return (
            <div key={slot.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-zinc-100 font-semibold">{slot.title_ru}</div>
                  <div className="text-xs text-zinc-400 mt-1">
                    Профиль: <span className="text-zinc-200">{profileNameById(slot.profileId)}</span>
                    {" · "}
                    Пул: <span className="text-zinc-200">{pool}</span>
                    {" · "}
                    Лимит замен: <span className="text-zinc-200">{maxRep}</span>
                  </div>
                </div>

                <div className="text-xs text-zinc-400 whitespace-nowrap">
                  Выбрано: <span className="text-zinc-200">{totalRep}</span>
                </div>
              </div>

              {/* default (остаток) */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
                <div className="text-xs text-zinc-400">По умолчанию</div>
                <div className="flex items-center justify-between gap-3 mt-1">
                  <div className="text-zinc-100 font-medium min-w-0 break-words">
                    {weaponLabel(weaponNameById, defId)}
                  </div>
                  <div className="text-zinc-100 font-semibold">×{defCount}</div>
                </div>
              </div>

              {/* options */}
              <div className="space-y-2">
                {slot.options.map((opt) => {
                  const c = st[opt] ?? 0;
                  const optMax = slot.optionMax?.[opt] ?? Number.POSITIVE_INFINITY;

                  const canInc = c < optMax && totalRep < maxRep && defCount > 0;
                  const canDec = c > 0;

                  return (
                    <div
                      key={opt}
                      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-zinc-100 font-medium break-words">
                          {weaponLabel(weaponNameById, opt)}
                        </div>
                        {optMax !== Number.POSITIVE_INFINITY ? (
                          <div className="text-xs text-zinc-400 mt-1">Макс: {optMax}</div>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-2">
                        <IconBtn disabled={!canDec} onClick={() => changeOption(slot, opt, -1)}>
                          −
                        </IconBtn>
                        <div className="w-10 text-center font-semibold text-zinc-100">×{c}</div>
                        <IconBtn disabled={!canInc} onClick={() => changeOption(slot, opt, +1)}>
                          +
                        </IconBtn>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
