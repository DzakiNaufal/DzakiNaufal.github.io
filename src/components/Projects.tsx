import { motion } from "motion/react";
import { useBahasa } from "../bahasa";
import { proyek, type Bidang, type Teks } from "../data/portfolio";
import { ProjectArt } from "./ProjectArt";
import { Reveal } from "./Reveal";

const saringan: [Bidang | null, Teks][] = [[null, { id: "Semua", en: "All" }], ["db", { id: "Basis data", en: "Databases" }], ["web", { id: "Web", en: "Web" }]];

export function Projects({ bidang, onBidang }: { bidang: Bidang | null; onBidang: (b: Bidang | null) => void }) {
  const { t } = useBahasa();
  return (
    <Reveal id="proyek">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-[18px]">
        <h2 className="heading">{t({ id: "Proyek", en: "Projects" })}</h2>
        <div role="group" aria-label={t({ id: "Sorot proyek", en: "Highlight projects" })} className="flex rounded-[10px] border border-rule bg-card p-[3px]">
          {saringan.map(([k, teks]) => (
            <button key={teks.id} type="button" aria-pressed={bidang === k} onClick={() => onBidang(k)}
              className="relative min-h-10 rounded-[7px] px-3.5 text-[0.92rem] text-muted transition-colors hover:text-ink aria-pressed:text-ink">
              {bidang === k && <motion.span layoutId="saring" className="absolute inset-0 rounded-[7px] bg-raise" />}
              <span className="relative">{t(teks)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 min-[680px]:grid-cols-2">
        {proyek.map((p, i) => (
          <motion.div key={p.id} className="grid min-w-0" initial={{ y: 48 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 130, damping: 20, delay: (i % 2) * 0.08 }}>
          <motion.article initial={false} whileHover={{ y: -5 }} whileTap={{ scale: 0.985 }} animate={{ opacity: !bidang || p.bidang.includes(bidang) ? 1 : 0.3 }}
            className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-rule bg-card transition-colors hover:border-line">
            <ProjectArt id={p.id} />
            <div className="flex flex-1 flex-col p-[clamp(18px,2.2vw,26px)]">
              <h3 className="text-[1.12rem] leading-snug font-medium tracking-[-0.012em]">{t(p.judul)}</h3>
              <p className="mt-1.5 mb-5 text-[0.97rem] text-muted">{t(p.deskripsi)}</p>
              <p className="mt-auto font-mono text-[0.84rem]"><span className="mr-3 text-acc">{p.id}</span>{t(p.stack)}</p>
            </div>
          </motion.article>
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}
