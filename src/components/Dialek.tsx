import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";

// Satu contoh dari data latih KabaAI (data/dataset_bakaba.jsonl).
const asal = "Malin Kundang berpamitan kepada ibunya untuk berlayar merantau mencari ilmu dan rezeki.";
const dialek = [
  ["Agam", "Malin Kundang mamintak izin ka mandenyo untuak marantau jauh ko mancari ilimu jo rasaki nan halal."],
  ["Tanah Datar", "Malin Kundang mahaturkan sambah kapado Bundo untuak malangkah marantau manuntuik ilimu jo rasaki nagari."],
  ["Limapuluh Kota", "Malin Kundang pamik ka mandenyo nak pai marantau jauh basamo kawan mancari ilimu jo rasaki elok."],
  ["Pesisir", "Malin Kundang pamik ka mandenyo untuak balayia ka lauik marantau mancari ilimu jo rasaki di rantau urang."],
];

export function Dialek() {
  const { bahasa, t } = useBahasa();
  const [i, setI] = useState(0);
  return (
    <div className="border-t border-rule p-[clamp(18px,2.4vw,30px)]">
      <p className="text-[0.88rem] text-muted">{t({ id: "Contoh dari data latihnya, bahasa Indonesia ke bahasa Minang", en: "A sample from the training data, Indonesian to Minang" })}</p>
      <p className="mt-2 max-w-[70ch] text-pretty" lang="id">{asal}</p>
      {bahasa === "en" && <p className="mt-1.5 max-w-[70ch] text-[0.97rem] text-pretty text-muted">In English: Malin Kundang says goodbye to his mother before sailing off to seek knowledge and a living.</p>}
      <div role="group" aria-label={t({ id: "Pilih dialek", en: "Choose a dialect" })} className="mt-4 flex flex-wrap gap-x-3.5 sm:gap-x-5">
        {dialek.map(([n], j) => (
          <button key={n} type="button" aria-pressed={i === j} onClick={() => setI(j)}
            className="relative min-h-11 text-[0.88rem] text-muted sm:text-[0.95rem] transition-colors hover:text-ink aria-pressed:text-ink">
            {n}
            {i === j && <motion.span layoutId="dialek" className="absolute inset-x-0 bottom-1.5 h-0.5 bg-acc" />}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-2 min-h-[6.2em] text-[clamp(1.12rem,2vw,1.35rem)] leading-[1.4] tracking-[-0.012em] sm:min-h-[2.9em]" lang="min">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="max-w-[62ch] text-pretty">{dialek[i][1]}</motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
