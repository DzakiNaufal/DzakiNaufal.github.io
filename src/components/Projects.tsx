import { motion } from "motion/react";
import { useState } from "react";
import kabaai from "../assets/kabaai.webp";
import reccaGelapEn from "../assets/recca-gelap-en.webp";
import reccaGelap from "../assets/recca-gelap.webp";
import reccaTerangEn from "../assets/recca-terang-en.webp";
import reccaTerang from "../assets/recca-terang.webp";
import velokasGelap from "../assets/velokas-gelap.webp";
import velokasTerang from "../assets/velokas-terang.webp";
import { useBahasa } from "../bahasa";
import { proyek, type Bidang, type Proyek, type Teks } from "../data/portfolio";
import { Dialek } from "./Dialek";
import { ProjectArt } from "./ProjectArt";
import { Reveal } from "./Reveal";

const saringan: [Bidang | null, Teks][] = [
  [null, { id: "Semua", en: "All" }], ["ai", { id: "AI", en: "AI" }], ["web", { id: "Web", en: "Web" }], ["db", { id: "Basis data", en: "Databases" }],
];
// Karya utama punya `peran`. Sisanya tampil ringkas di bawahnya.
const utama = proyek.filter((p) => p.peran);
const lain = proyek.filter((p) => !p.peran);

type Gambar = { gelap: Teks; terang?: Teks; w: number; h: number; alt: Teks };
const gambar: Record<string, Gambar> = {
  P1: { gelap: { id: kabaai, en: kabaai }, w: 1200, h: 562, alt: { id: "Tujuh tokoh animasi KabaAI berbusana Minang di depan rumah gadang", en: "Seven KabaAI animated characters in Minang dress in front of a rumah gadang" } },
  P2: { gelap: { id: reccaGelap, en: reccaGelapEn }, terang: { id: reccaTerang, en: reccaTerangEn }, w: 1120, h: 665, alt: { id: "Halaman utama Recca dengan daftar produk", en: "Recca’s home page with its product list" } },
  P3: { gelap: { id: velokasGelap, en: velokasGelap }, terang: { id: velokasTerang, en: velokasTerang }, w: 1120, h: 665, alt: { id: "Rekap saldo dan transaksi di VeloKas, memakai data contoh", en: "VeloKas balance and transaction summary, in Indonesian, with sample data" } },
};

function Cuplikan({ id, className = "" }: { id: string; className?: string }) {
  const { t } = useBahasa();
  const g = gambar[id];
  if (!g) return null;
  const img = (src: string, c: string) => <img src={src} width={g.w} height={g.h} alt={t(g.alt)} loading="lazy" className={`h-auto w-full object-cover ${c} ${className}`} />;
  return <>{img(t(g.gelap), g.terang ? "terang:hidden" : "")}{g.terang && img(t(g.terang), "hidden terang:block")}</>;
}

function Tautan({ p }: { p: Proyek }) {
  const { t } = useBahasa();
  if (!p.kode) return null;
  return (
    <a href={p.kode} aria-label={t({ id: `Lihat kode ${p.judul.id} di GitHub`, en: `See the code for ${p.judul.en} on GitHub` })}
      className="mt-2 inline-flex min-h-11 items-center self-start underline decoration-line underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">
      {t({ id: "Lihat kode di GitHub", en: "See the code on GitHub" })}
    </a>
  );
}

export function Projects() {
  const [bidang, setBidang] = useState<Bidang | null>(null);
  const { t } = useBahasa();
  const redup = (p: Proyek) => ({ opacity: !bidang || p.bidang.includes(bidang) ? 1 : 0.3 });

  return (
    <Reveal id="proyek">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-[18px]">
        <h2 className="heading">{t({ id: "Proyek", en: "Projects" })}</h2>
        <div role="group" aria-label={t({ id: "Sorot proyek", en: "Highlight projects" })} className="flex rounded-[10px] border border-rule bg-card p-[3px]">
          {saringan.map(([k, teks]) => (
            <button key={teks.id} type="button" aria-pressed={bidang === k} onClick={() => setBidang(k)}
              className="relative min-h-10 rounded-[7px] px-3 text-[0.92rem] text-muted transition-colors hover:text-ink aria-pressed:text-ink sm:px-3.5">
              {bidang === k && <motion.span layoutId="saring" className="absolute inset-0 rounded-[7px] bg-raise" />}
              <span className="relative">{t(teks)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 min-[800px]:grid-cols-2">
        {utama.map((p, i) => (
          <motion.article key={p.id} id={p.id} initial={false} animate={redup(p)}
            className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-rule bg-card ${i === 0 ? "min-[800px]:col-span-2" : ""}`}>
            <div className={i === 0 ? "min-[800px]:grid min-[800px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]" : "flex flex-1 flex-col"}>
              <div className={`overflow-hidden border-b border-rule ${i === 0 ? "min-[800px]:border-r min-[800px]:border-b-0" : ""}`}>
                <Cuplikan id={p.id} className={i === 0 ? "min-[800px]:h-full" : ""} />
              </div>
              <div className="flex flex-1 flex-col p-[clamp(18px,2.4vw,30px)]">
                <h3 className="text-[clamp(1.4rem,2.4vw,1.75rem)] leading-tight font-medium tracking-[-0.025em]">{t(p.judul)}</h3>
                <p className="mt-2 text-pretty">{p.peran && t(p.peran)}</p>
                <p className="mt-3 mb-5 text-[0.97rem] text-pretty text-muted">{t(p.deskripsi)}</p>
                <p className="mt-auto font-mono text-[0.84rem]">{t(p.stack)}</p>
                <Tautan p={p} />
              </div>
            </div>
            {p.id === "P1" && <Dialek />}
          </motion.article>
        ))}
      </div>

      <h3 className="mt-14 text-[1.35rem] font-medium tracking-[-0.02em]">{t({ id: "Proyek lain", en: "Other projects" })}</h3>
      <ul className="mt-5 divide-y divide-rule border-y border-rule">
        {lain.map((p) => (
          <motion.li key={p.id} id={p.id} initial={false} animate={redup(p)} className="grid gap-x-8 py-5 min-[680px]:grid-cols-[210px_minmax(0,1fr)] min-[680px]:items-center">
            <div className="hidden min-[680px]:block"><ProjectArt id={p.id} /></div>
            <div className="flex flex-col">
              <h4 className="text-[1.12rem] leading-snug font-medium tracking-[-0.012em]">{t(p.judul)}</h4>
              <p className="mt-1.5 max-w-[68ch] text-[0.97rem] text-pretty text-muted">{t(p.deskripsi)}</p>
              <p className="mt-3 font-mono text-[0.84rem]">{t(p.stack)}</p>
              <Tautan p={p} />
            </div>
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}
