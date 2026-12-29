import { motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";
import { proyek, type Bidang, type Teks } from "../data/portfolio";
import { ProjectArt } from "./ProjectArt";
import { Reveal } from "./Reveal";

const saringan: [Bidang | null, Teks][] = [[null, { id: "Semua", en: "All" }], ["db", { id: "Basis data", en: "Databases" }], ["web", { id: "Web", en: "Web" }]];

// Kalau jumlahnya ganjil, kartu terakhir melebar supaya barisnya tetap penuh.
const lebar = (i: number) => proyek.length % 2 === 1 && i === proyek.length - 1;

export function Projects() {
  const [bidang, onBidang] = useState<Bidang | null>(null);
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
          <div key={p.id} id={p.id} className={`grid min-w-0 scroll-mt-6 ${lebar(i) ? "min-[680px]:col-span-2" : ""}`}>
          <motion.div className="grid min-w-0" initial={{ y: 48 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 130, damping: 20, delay: (i % 2) * 0.08 }}>
          <motion.article initial={false} whileHover={{ y: -5 }} whileTap={{ scale: 0.985 }} animate={{ opacity: !bidang || p.bidang.includes(bidang) ? 1 : 0.3 }}
            className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-rule bg-card transition-colors hover:border-line ${lebar(i) ? "min-[680px]:grid min-[680px]:grid-cols-2" : ""}`}>
            <ProjectArt id={p.id} lebar={lebar(i)} />
            <div className="flex flex-1 flex-col p-[clamp(18px,2.2vw,26px)]">
              <h3 className="text-[1.12rem] leading-snug font-medium tracking-[-0.012em]">{t(p.judul)}</h3>
              <p className="mt-1.5 mb-5 text-[0.97rem] text-muted">{t(p.deskripsi)}</p>
              <p className="mt-auto font-mono text-[0.84rem]"><span className="mr-3 text-acc">{p.id}</span>{t(p.stack)}</p>
              {p.kode && (
                <a href={p.kode} aria-label={t({ id: `Lihat kode ${p.judul.id} di GitHub`, en: `See the code for ${p.judul.en} on GitHub` })}
                  className="mt-3 inline-flex min-h-11 items-center self-start underline decoration-line underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">
                  {t({ id: "Lihat kode di GitHub", en: "See the code on GitHub" })}
                </a>
              )}
            </div>
          </motion.article>
          </motion.div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
