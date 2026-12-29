import { useBahasa } from "../bahasa";
import { keahlian } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Skills() {
  const { t } = useBahasa();
  return (
    <Reveal id="keahlian">
      <h2 className="heading">{t({ id: "Keahlian", en: "Skills" })}</h2>
      <dl className="mt-7 divide-y divide-rule border-y border-rule">
        {keahlian.map((k) => (
          <div key={k.nama.id} className="grid gap-x-8 gap-y-1.5 py-5 min-[680px]:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] min-[680px]:items-baseline min-[680px]:py-6">
            <dt className="text-muted">{t(k.nama)}</dt>
            <dd className="text-[clamp(1.12rem,2.2vw,1.42rem)] leading-snug tracking-[-0.015em] text-pretty">{k.isi.map(t).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
