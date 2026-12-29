import { Code, Database, GitBranch } from "lucide-react";
import { useBahasa } from "../bahasa";
import { keahlian } from "../data/portfolio";
import { Reveal } from "./Reveal";

const ikon = [Database, Code, GitBranch];

export function Skills() {
  const { t } = useBahasa();
  return (
    <Reveal id="keahlian">
      <h2 className="heading">{t({ id: "Keahlian", en: "Skills" })}</h2>
      <div className="mt-7 grid divide-y divide-rule rounded-2xl border border-rule bg-card min-[760px]:grid-cols-3 min-[760px]:divide-x min-[760px]:divide-y-0">
        {keahlian.map((k, i) => {
          const Ikon = ikon[i % ikon.length];
          return (
            <div key={k.nama.id} className="p-[clamp(20px,2.6vw,32px)]">
              <Ikon size={24} strokeWidth={1.5} aria-hidden className="mb-4 text-acc min-[760px]:mb-10" />
              <h3 className="text-[1.12rem] font-medium tracking-[-0.012em]">{t(k.nama)}</h3>
              <ul className="mt-3 text-muted">{k.isi.map((x) => <li key={x.id} className="py-1">{t(x)}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
