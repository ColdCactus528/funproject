import { Link } from "react-router-dom";
import {
  detachmentRule,
  enhancements,
  factionRule,
  rituals,
  stratagems,
  coreStratagems
} from "../data/rules";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
      {children}
    </div>
  );
}

function BlueTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#0b4d73] bg-[#06253a] px-3 py-2 text-white font-semibold">
      {children}
    </div>
  );
}

export function RulesPage() {
  return (
    <div className="p-4 max-w-xl mx-auto space-y-4 text-zinc-100">
      <div className="flex items-center justify-between">
        <Link to="/" className="underline text-zinc-300">
          ← К армии
        </Link>
      </div>

      <h1 className="text-xl font-bold">Правила Thousand Sons</h1>

      {/* Фракция */}
      <section className="space-y-2">
        <BlueTitle>{factionRule.title_ru}</BlueTitle>
        <Card>
          <div className="text-sm text-zinc-200 whitespace-pre-wrap">{factionRule.intro_ru}</div>

          <div className="mt-3">
            <div className="font-semibold">Как работает</div>
            <ul className="mt-2 list-disc pl-5 text-sm text-zinc-200 space-y-1">
              {factionRule.how_ru.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <div className="font-semibold">Psychic test sequence</div>
            <ol className="mt-2 list-decimal pl-5 text-sm text-zinc-200 space-y-1">
              {factionRule.psychic_test_sequence_ru.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
        </Card>

        <div className="space-y-2">
          <div className="font-semibold">Ритуалы</div>
          {rituals.map((r) => (
            <details
              key={r.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3"
            >
              <summary className="cursor-pointer select-none font-semibold">
                {r.name_ru} <span className="text-zinc-400">• WC {r.warp_charge}</span>
              </summary>
              <div className="mt-2 text-sm text-zinc-200 whitespace-pre-wrap">{r.text_ru}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Детачмент */}
      <section className="space-y-2">
        <BlueTitle>{detachmentRule.title_ru}</BlueTitle>
        <Card>
          <div className="text-sm text-zinc-200 whitespace-pre-wrap">{detachmentRule.text_ru}</div>

          <div className="mt-3 space-y-2">
            {detachmentRule.options_ru.map((o) => (
              <details key={o.name_ru} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
                <summary className="cursor-pointer select-none font-semibold">{o.name_ru}</summary>
                <div className="mt-2 text-sm text-zinc-200">{o.text_ru}</div>
              </details>
            ))}
          </div>
        </Card>
      </section>

      {/* Энхансменты */}
      <section className="space-y-2">
        <BlueTitle>Enhancements</BlueTitle>
        <div className="space-y-2">
          {enhancements.map((e) => (
            <Card key={e.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="font-semibold">{e.name_ru}</div>
                <div className="text-zinc-300 whitespace-nowrap">{e.pts} pts</div>
              </div>
              <div className="mt-2 text-sm text-zinc-200 whitespace-pre-wrap">{e.text_ru}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Стратагемы */}
      <section className="space-y-2">
        <BlueTitle>Core Stratagems (общие)</BlueTitle>
        <div className="space-y-2">
          {coreStratagems.map((s) => (
            <details key={s.id} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
              <summary className="cursor-pointer select-none font-semibold">
                {s.name_ru} <span className="text-zinc-400">• {s.cp}CP • {s.kind_ru}</span>
              </summary>

              <div className="mt-2 text-sm text-zinc-200 space-y-2">
                <div><span className="text-zinc-400">Когда:</span> {s.when_ru}</div>
                <div><span className="text-zinc-400">Цель:</span> {s.target_ru}</div>
                <div><span className="text-zinc-400">Эффект:</span> {s.effect_ru}</div>
              </div>
            </details>
          ))}
        </div>

        <div className="pt-2" />

        <BlueTitle>Stratagems (Thousand Sons detachment)</BlueTitle>
        <div className="space-y-2">
          {stratagems.map((s) => (
            <details key={s.id} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
              <summary className="cursor-pointer select-none font-semibold">
                {s.name_ru} <span className="text-zinc-400">• {s.cp}CP • {s.kind_ru}</span>
              </summary>

              <div className="mt-2 text-sm text-zinc-200 space-y-2">
                <div><span className="text-zinc-400">Когда:</span> {s.when_ru}</div>
                <div><span className="text-zinc-400">Цель:</span> {s.target_ru}</div>
                <div><span className="text-zinc-400">Эффект:</span> {s.effect_ru}</div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
