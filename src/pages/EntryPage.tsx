import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { armyById } from "../data/army";
import { datasheetById } from "../data/datasheets";

import type { Datasheet, Weapon, WeaponId, WargearSlot, ModelProfile } from "../domain/types";
import { initLoadout, normalizeLoadout, type LoadoutState } from "../domain/loadout";
import { LoadoutEditor } from "../components/LoadoutEditor";

// -------------------- UI мелочи --------------------

function StatPill({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2">
      <div className="text-xs text-zinc-400">{k}</div>
      <div className="font-semibold text-zinc-100">{v}</div>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-zinc-100 font-semibold">{children}</h3>;
}

function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">{children}</div>;
}

// -------------------- Header --------------------

function SheetHeader({ d, note }: { d: Datasheet; note?: string }) {
  return (
    <Card>
      <div className="text-zinc-100 font-bold text-lg">{d.name_ru}</div>
      <div className="text-xs text-zinc-400">{d.kind === "leader" ? "Лидер" : "Юнит"}</div>
      {note ? <div className="mt-2 text-xs text-zinc-300 whitespace-pre-wrap">{note}</div> : null}
    </Card>
  );
}

// -------------------- Abilities --------------------

function AbilitiesBlock(props: { title: string; abilities?: { name_ru: string; text_ru: string }[] }) {
  const { title, abilities } = props;
  if (!abilities?.length) return null;

  return (
    <div className="space-y-2">
      <SectionTitle>{title}</SectionTitle>
      <Card>
        <div className="space-y-2">
          {abilities.map((a, idx) => (
            <details key={idx} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
              <summary className="cursor-pointer select-none font-semibold text-zinc-100">
                {a.name_ru}
              </summary>
              <div className="mt-2 text-sm text-zinc-200 whitespace-pre-wrap">{a.text_ru}</div>
            </details>
          ))}
        </div>
      </Card>
    </div>
  );
}

// -------------------- Profile view --------------------

function BlueCard({ children }: { children: ReactNode }) {
  return (
    <div className={[
        "rounded-2xl p-4",
        // насыщенная синяя подложка
        "bg-[#061a2f]",
        // ярче граница + мягкое свечение
        "border border-[#1d6fb8]",
        "shadow-[0_0_0_1px_rgba(29,111,184,0.15),0_8px_24px_rgba(0,0,0,0.35)]",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function ProfileStats({ p }: { p: ModelProfile }) {
  return (
    <BlueCard>
      <div className="font-semibold text-white">{p.name_ru}</div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatPill k="M" v={p.stats.M} />
        <StatPill k="T" v={String(p.stats.T)} />
        <StatPill k="Sv" v={p.stats.Sv} />
        <StatPill k="W" v={String(p.stats.W)} />
        <StatPill k="Ld" v={p.stats.Ld} />
        <StatPill k="OC" v={String(p.stats.OC)} />
        {p.stats.Inv ? <StatPill k="Inv" v={p.stats.Inv} /> : null}
      </div>
    </BlueCard>
  );
}

// -------------------- Weapons view --------------------

function InlineMeta({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-zinc-300 whitespace-nowrap">{children}</span>;
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-2">
      <div className="text-xs text-zinc-400">{k}</div>
      <div className="font-semibold text-zinc-100">{v}</div>
    </div>
  );
}

function WeaponsView(props: { title: string; weapons?: Weapon[]; counts?: Record<WeaponId, number> }) {
  const { title, weapons, counts } = props;
  const list = weapons ?? [];
  if (!list.length) return null;

  const filtered = counts ? list.filter((w) => (counts[w.id] ?? 0) > 0) : list;
  if (!filtered.length) return null;

  return (
    <section className="space-y-2">
      <SectionTitle>{title}</SectionTitle>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-2">
        {filtered.map((w) => {
          const c = counts ? counts[w.id] ?? 0 : undefined;
          const tagsText = w.type_tags?.length ? w.type_tags.join(", ") : "";

          return (
            <div key={w.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-zinc-100 whitespace-normal break-words">
                    {w.name_ru}
                    {tagsText ? (
                      <>
                        {" "}
                        <InlineMeta>• {tagsText}</InlineMeta>
                      </>
                    ) : null}
                    {typeof c === "number" ? (
                      <>
                        {" "}
                        <InlineMeta>• ×{c}</InlineMeta>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
                <KV k="Дальн." v={w.range} />
                <KV k="A" v={w.attacks} />
                <KV k="Навык" v={w.skill} />
                <KV k="S" v={w.strength} />
                <KV k="AP" v={w.ap} />
                <KV k="D" v={w.damage} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Table (desktop) */}
      <div className="hidden sm:block overflow-x-auto rounded-2xl border border-zinc-800">
        <table className="min-w-[760px] w-full text-sm">
          <thead className="bg-zinc-900 text-zinc-200">
            <tr>
              <th className="text-left p-2">Оружие</th>
              <th className="p-2">Кол-во</th>
              <th className="p-2">Дальн.</th>
              <th className="p-2">A</th>
              <th className="p-2">Навык</th>
              <th className="p-2">S</th>
              <th className="p-2">AP</th>
              <th className="p-2">D</th>
            </tr>
          </thead>
          <tbody className="bg-zinc-950 text-zinc-100">
            {filtered.map((w) => {
              const c = counts ? counts[w.id] ?? 0 : undefined;
              return (
                <tr key={w.id} className="border-t border-zinc-900">
                  <td className="p-2">
                    <div className="font-medium">{w.name_ru}</div>
                    {w.type_tags?.length ? (
                      <div className="text-xs text-zinc-400 mt-1">{w.type_tags.join(", ")}</div>
                    ) : null}
                  </td>
                  <td className="p-2 text-center font-semibold">{typeof c === "number" ? c : "—"}</td>
                  <td className="p-2 text-center">{w.range}</td>
                  <td className="p-2 text-center">{w.attacks}</td>
                  <td className="p-2 text-center">{w.skill}</td>
                  <td className="p-2 text-center">{w.strength}</td>
                  <td className="p-2 text-center">{w.ap}</td>
                  <td className="p-2 text-center">{w.damage}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// -------------------- Loadout -> counts --------------------

function countsByProfileFromLoadout(unit: Datasheet, loadout: LoadoutState) {
  const slots = unit.wargearSlots ?? [];
  const res: Record<string, Record<WeaponId, number>> = {};

  for (const slot of slots) {
    const profileId = slot.profileId;
    const slotState = loadout[slot.id] ?? {};
    const m = (res[profileId] ??= {});

    for (const [wid, c] of Object.entries(slotState) as Array<[WeaponId, number]>) {
      if (!c) continue;
      m[wid] = (m[wid] ?? 0) + c;
    }
  }

  return res;
}

// Берём только слоты выбранного профиля + слоты, на которые он ссылается через link (для linked-замен)
function datasheetForProfileEditor(unit: Datasheet, profileId: string): Datasheet {
  const all = unit.wargearSlots ?? [];
  const primary = all.filter((s) => s.profileId === profileId);

  const ref = new Set<string>();
  for (const s of primary) for (const l of s.link ?? []) ref.add(l.slotId);

  const extra = all.filter((s) => ref.has(s.id));
  const merged: WargearSlot[] = [...primary];
  for (const s of extra) if (!merged.some((x) => x.id === s.id)) merged.push(s);

  return { ...unit, wargearSlots: merged };
}

// -------------------- Page --------------------

export function EntryPage() {
  const { entryId } = useParams();

  const entry = entryId ? armyById[entryId] : undefined;
  const unit = entry ? datasheetById[entry.unitId] : undefined;
  const leader = entry?.leaderId ? datasheetById[entry.leaderId] : undefined;

  const profileCounts = entry?.profileCounts ?? {};
  const slots: WargearSlot[] = unit?.wargearSlots ?? [];

  const canEditLoadout =
    Boolean(entry) && Boolean(unit) && slots.length > 0 && Object.keys(profileCounts).length > 0;

  const storageKey = entry ? `loadout:${entry.id}` : "";

  const [loadout, setLoadout] = useState<LoadoutState>(() => {
    if (!canEditLoadout || !storageKey || !unit) return {};
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as LoadoutState;
        return normalizeLoadout(unit, profileCounts, parsed);
      } catch {
        // ignore
      }
    }
    return initLoadout(unit, profileCounts);
  });

  useEffect(() => {
    if (!canEditLoadout || !storageKey || !unit) {
      setLoadout({});
      return;
    }

    const raw = localStorage.getItem(storageKey);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as LoadoutState;
        setLoadout(normalizeLoadout(unit, profileCounts, parsed));
        return;
      } catch {
        // ignore
      }
    }
    setLoadout(initLoadout(unit, profileCounts));
  }, [canEditLoadout, storageKey, unit, profileCounts]);

  useEffect(() => {
    if (!canEditLoadout || !storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(loadout));
  }, [canEditLoadout, storageKey, loadout]);

  const countsByProfile = useMemo<Record<string, Record<WeaponId, number>>>(() => {
    if (!canEditLoadout || !unit) return {};
    return countsByProfileFromLoadout(unit, loadout);
  }, [canEditLoadout, unit, loadout]);

  const extraNames: Record<string, string> = {
    "icon-of-flame": "Икона пламени",
    brayhorn: "Brayhorn",
    "herd-banner": "Herd banner",
  };

  const weaponNameById = (id: WeaponId) => {
    if (extraNames[id]) return extraNames[id];
    if (!unit) return id;

    const allUnit = [...(unit.ranged ?? []), ...(unit.melee ?? [])];
    const fromUnit = allUnit.find((w) => w.id === id)?.name_ru;
    if (fromUnit) return fromUnit;

    // на всякий случай (если где-то будут ссылки на оружие лидера)
    const allLeader = leader ? [...(leader.ranged ?? []), ...(leader.melee ?? [])] : [];
    return allLeader.find((w) => w.id === id)?.name_ru ?? id;
  };

  const profileNameById = (pid: string) => unit?.profiles.find((p) => p.id === pid)?.name_ru ?? pid;

  // Совместимость с разными версиями LoadoutEditor (with/without onlyProfileId)
  const LoadoutEditorAny = LoadoutEditor as unknown as React.ComponentType<any>;

  if (!entry || !unit) {
    return (
      <div className="p-4 max-w-xl mx-auto text-zinc-100">
        <Link to="/" className="underline text-zinc-300">
          ← Назад
        </Link>
        <div className="mt-4">Запись не найдена.</div>
      </div>
    );
  }

  const shownProfiles = unit.profiles.filter((p) => {
    const n = profileCounts[p.id] ?? 0;
    return n > 0 || unit.profiles.length === 1;
  });

  return (
    <div className="p-4 max-w-xl mx-auto space-y-4">
      <Link to="/" className="underline text-zinc-300">
        ← К армии
      </Link>

      <SheetHeader d={unit} note={entry.note_ru} />

      <AbilitiesBlock title="Способности отряда" abilities={unit.abilities} />
      {leader ? <AbilitiesBlock title="Способности лидера" abilities={leader.abilities} /> : null}

      {!canEditLoadout ? (
        <Card>
          <div className="text-sm text-zinc-300">
            Чтобы включить счётчики оружия: добавь{" "}
            <span className="text-zinc-100 font-semibold">wargearSlots</span> в datasheet юнита (и
            оружие с <span className="text-zinc-100 font-semibold">id</span>).
          </div>
        </Card>
      ) : null}

      {/* Профили юнита */}
      {shownProfiles.map((p) => {
        const n = profileCounts[p.id] ?? 0;
        const editorSheet = datasheetForProfileEditor(unit, p.id);
        const hasVisibleEditorSlots = (editorSheet.wargearSlots ?? []).some(
          (s) => !s.hidden && (s.options?.length ?? 0) > 0,
        );

        return (
          <div key={p.id} className="space-y-2">
            <SectionTitle>
              {p.name_ru}
              {n > 0 ? <span className="text-zinc-400"> • ×{n}</span> : null}
            </SectionTitle>

            <ProfileStats p={p} />

            {canEditLoadout && hasVisibleEditorSlots ? (
              <Card>
                <div className="text-zinc-100 font-semibold mb-3">Снаряжение</div>
                <LoadoutEditorAny
                  datasheet={editorSheet}
                  profileCounts={profileCounts}
                  loadout={loadout}
                  setLoadout={setLoadout}
                  weaponNameById={weaponNameById}
                  profileNameById={profileNameById}
                  onlyProfileId={p.id}
                />
              </Card>
            ) : null}

            <WeaponsView
              title="Стрельба"
              weapons={unit.ranged}
              counts={canEditLoadout ? countsByProfile[p.id] : undefined}
            />
            <WeaponsView
              title="Ближний бой"
              weapons={unit.melee}
              counts={canEditLoadout ? countsByProfile[p.id] : undefined}
            />
          </div>
        );
      })}

      {/* Лидер */}
      {leader ? (
        <div className="space-y-2">
          <SectionTitle>Лидер</SectionTitle>
          <SheetHeader d={leader} />

          {leader.profiles.map((p) => (
            <ProfileStats key={p.id} p={p} />
          ))}

          <WeaponsView title="Стрельба (лидер)" weapons={leader.ranged} />
          <WeaponsView title="Ближний бой (лидер)" weapons={leader.melee} />
        </div>
      ) : null}
    </div>
  );
}
