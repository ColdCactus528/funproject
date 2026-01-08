import type { Weapon, WeaponId } from "../domain/types";

export function WeaponsView(props: {
  title: string;
  weapons?: Weapon[];
  counts: Record<WeaponId, number>;
}) {
  const { title, weapons, counts } = props;
  const list = (weapons ?? []).filter((w) => (counts[w.id] ?? 0) > 0);
  if (!list.length) return null;

  return (
    <section className="space-y-2">
      <h3 className="text-zinc-100 font-semibold">{title}</h3>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-2">
        {list.map((w) => (
          <div key={w.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="font-semibold text-zinc-100">
                {w.name_ru} <span className="text-zinc-300">×{counts[w.id]}</span>
              </div>
              {w.type_tags?.length ? (
                <div className="flex flex-wrap gap-1 justify-end">
                  {w.type_tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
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
        ))}
      </div>

      {/* Table */}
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
            {list.map((w) => (
              <tr key={w.id} className="border-t border-zinc-900">
                <td className="p-2">
                  <div className="font-medium">{w.name_ru}</div>
                  {w.type_tags?.length ? (
                    <div className="text-xs text-zinc-400 mt-1">{w.type_tags.join(", ")}</div>
                  ) : null}
                </td>
                <td className="p-2 text-center font-semibold">{counts[w.id]}</td>
                <td className="p-2 text-center">{w.range}</td>
                <td className="p-2 text-center">{w.attacks}</td>
                <td className="p-2 text-center">{w.skill}</td>
                <td className="p-2 text-center">{w.strength}</td>
                <td className="p-2 text-center">{w.ap}</td>
                <td className="p-2 text-center">{w.damage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-2">
      <div className="text-xs text-zinc-400">{k}</div>
      <div className="font-semibold text-zinc-100">{v}</div>
    </div>
  );
}
