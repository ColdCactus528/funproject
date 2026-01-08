import { Link } from "react-router-dom";
import { army } from "../data/army";
import { datasheetById } from "../data/datasheets";

function totalModels(profileCounts: Record<string, number>) {
  return Object.values(profileCounts).reduce((a, b) => a + b, 0);
}

export function ArmyListPage() {
  return (
    <div className="p-4 max-w-xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-zinc-100">Армия</h1>

        <Link
          to="/rules"
          className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-100 active:scale-[0.99] transition"
        >
          Правила →
        </Link>
      </div>

      <div className="space-y-3">
        {army.map((entry) => {
          const unit = datasheetById[entry.unitId];
          const leader = entry.leaderId ? datasheetById[entry.leaderId] : undefined;
          const count = totalModels(entry.profileCounts);

          return (
            <Link
              key={entry.id}
              to={`/entry/${entry.id}`}
              className="block rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 active:scale-[0.99] transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-zinc-100 font-semibold">
                    {unit.name_ru}
                    {count > 0 ? ` ×${count}` : ""}
                  </div>

                  <div className="text-sm text-zinc-300 mt-1">
                    {leader ? (
                      <>
                        Лидер: <span className="text-zinc-100">{leader.name_ru}</span>
                      </>
                    ) : (
                      <>
                        Лидер: <span className="text-zinc-500">—</span>
                      </>
                    )}
                  </div>

                  {entry.note_ru ? (
                    <div className="text-xs text-zinc-400 mt-2">{entry.note_ru}</div>
                  ) : null}
                </div>

                <div className="text-zinc-400 text-sm">›</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
