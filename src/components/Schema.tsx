import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { adaTahun, awal, nama, simpul, type NodeKey } from "../data/portfolio";

type Kawat = { garis: string; ujung: string; rel: [number, number]; satu: [number, number]; banyak: [number, number] };

const baris = "flex min-h-11 w-full items-center justify-between gap-2.5 px-3.5 text-left font-mono text-[0.88rem]";
const terpilih = "aria-pressed:bg-acc/15 aria-pressed:text-acc";

/** Menghitung garis relasi dari posisi tabel: menyamping di layar lebar, menurun di ponsel. */
function ukur(can: HTMLElement, rel: HTMLElement): Kawat {
  const o = can.getBoundingClientRect();
  const r = (nama: string) => {
    const b = can.querySelector(`[data-u=${nama}]`)!.getBoundingClientRect();
    return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top, m: (b.top + b.bottom) / 2 - o.top };
  };
  const a = r("dzakk"), b = r("proyek"), y1 = r("pk").m, y2 = r("fk").m, c = 12;
  if (b.t > a.b) {
    const x = (a.r + o.width) / 2;
    return {
      garis: `M${a.r} ${y1}H${x - c}Q${x} ${y1} ${x} ${y1 + c}V${b.t}`,
      ujung: `M${a.r + 9} ${y1 - 7}v14M${x - 8} ${b.t}L${x} ${b.t - 13}L${x + 8} ${b.t}`,
      rel: [Math.min(x, o.width - rel.offsetWidth / 2), (a.b + b.t) / 2 - 8],
      satu: [a.r + 21, y1 - 10], banyak: [x + 18, b.t - 6],
    };
  }
  const x = (a.r + b.l) / 2;
  return {
    garis: `M${a.r} ${y1}H${x - c}Q${x} ${y1} ${x} ${y1 + c}V${y2 - c}Q${x} ${y2} ${x + c} ${y2}H${b.l}`,
    ujung: `M${a.r + 9} ${y1 - 7}v14M${b.l} ${y2 - 8}L${b.l - 13} ${y2}L${b.l} ${y2 + 8}`,
    rel: [x, (y1 + y2) / 2], satu: [a.r + 22, y1 - 10], banyak: [b.l - 24, y2 - 10],
  };
}

export function Schema() {
  const { bahasa, t } = useBahasa();
  const [pilih, setPilih] = useState<NodeKey | null>(null);
  const [kawat, setKawat] = useState<Kawat | null>(null);
  const can = useRef<HTMLDivElement>(null);
  const rel = useRef<HTMLButtonElement>(null);
  const info = pilih ? simpul[pilih] : awal;

  useLayoutEffect(() => {
    const el = can.current!;
    const hitung = () => setKawat(ukur(el, rel.current!));
    hitung();
    const ro = new ResizeObserver(hitung);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bahasa]); // lebar nama relasi ikut bahasanya

  const klik = (k: NodeKey) => setPilih(k);
  const Judul = ({ k, children }: { k: NodeKey; children: ReactNode }) => (
    <button type="button" aria-pressed={pilih === k} onClick={() => klik(k)}
      className={`flex min-h-11 w-full items-center bg-raise px-3.5 text-left font-medium transition-colors hover:text-acc focus-visible:-outline-offset-3 ${terpilih}`}>
      {children}
    </button>
  );
  const kolom = (k: NodeKey, nama: string, tipe: string) => (
    <button type="button" aria-pressed={pilih === k} onClick={() => klik(k)}
      className={`${baris} group transition-colors hover:bg-raise focus-visible:-outline-offset-3 ${terpilih}`}>
      {nama} <span className="text-[0.82rem] text-muted group-aria-pressed:text-acc">{tipe}</span>
    </button>
  );
  const kunci = (u: string | undefined, nama: string, tipe: string) => (
    <div data-u={u} className={baris}>{nama} <span className="text-[0.82rem] text-acc">{tipe}</span></div>
  );
  const tabel = "divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-bg";

  return (
    <section id="skema">
      <h2 className="heading">{t({ id: "Data di balik portofolio ini", en: "The data behind this portfolio" })}</h2>
    <div className="mt-7 grid overflow-hidden rounded-2xl border border-rule bg-card min-[960px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="@container grid min-w-0 content-center p-[clamp(18px,3.4vw,44px)]">
        <div ref={can} role="group" aria-label={t({ id: "Skema data interaktif tentang Dzakk", en: "Interactive data schema of Dzakk" })}
          className="relative @min-[540px]:grid @min-[540px]:grid-cols-[minmax(0,1fr)_132px_minmax(0,1fr)] @min-[540px]:items-start">
          {kawat && (
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none stroke-line stroke-[1.5]">
              <path id="kawat" d={kawat.garis} />
              <path d={kawat.ujung} />
              <g className="fill-muted stroke-none font-mono text-sm" textAnchor="middle">
                <text x={kawat.satu[0]} y={kawat.satu[1]}>1</text>
                <text x={kawat.banyak[0]} y={kawat.banyak[1]}>N</text>
              </g>
              <circle r="4.5" className="packet fill-acc stroke-none">
                <animateMotion dur="2.8s" repeatCount="indefinite"><mpath href="#kawat" /></animateMotion>
              </circle>
            </svg>
          )}
          <div data-u="dzakk" className={`${tabel} relative w-[76%] @min-[540px]:w-auto`}>
            {Judul({ k: "dz", children: "Dzakk" })}
            {kunci("pk", "id", "PK")}
            {kolom("trpl", t(nama.prodi), t(nama.trpl))}
            {kolom("db", t(nama.db), "true")}
            {kolom("web", "web", "true")}
            {kolom("ai", "ai", "true")}
            {kolom("iot", "iot", "true")}
          </div>
          <button ref={rel} type="button" aria-pressed={pilih === "rel"} onClick={() => klik("rel")}
            style={kawat ? { left: kawat.rel[0], top: kawat.rel[1] } : { visibility: "hidden" }}
            className="absolute min-h-10 -translate-1/2 whitespace-nowrap rounded-[10px] border border-line bg-card px-3 text-[0.88rem] transition-colors hover:border-ink aria-pressed:border-acc aria-pressed:text-acc">
            {t(nama.rel)}
          </button>
          <div data-u="proyek" className={`${tabel} relative mt-[84px] ml-auto w-[76%] @min-[540px]:col-start-3 @min-[540px]:mt-14 @min-[540px]:w-full`}>
            {Judul({ k: "pr", children: t(nama.proyek) })}
            {kunci(undefined, "id", "PK")}
            {kunci("fk", "dzakk_id", "FK")}
            {kolom("judul", t(nama.judul), "text")}
            {adaTahun && kolom("tahun", t(nama.tahun), "year")}
            {kolom("stack", "stack", "text")}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-t border-rule min-[960px]:border-t-0 min-[960px]:border-l">
        <div className="min-h-[10.6em] border-b min-[960px]:min-h-[9.2em] border-rule px-[clamp(18px,2.4vw,28px)] py-[18px]">
          <p className="mb-1.5 text-[0.86rem] text-muted">Query</p>
          <Ganti k={pilih}>
            <code className="block font-mono text-[0.9rem] leading-relaxed wrap-anywhere text-acc">{t(info.sql)}</code>
            <p className="mt-2 text-pretty text-muted">{t(info.arti)}</p>
          </Ganti>
        </div>
        <div aria-live="polite" className="flex flex-1 flex-col px-[clamp(18px,2.4vw,28px)] py-[18px]">
          <p className="mb-1.5 text-[0.86rem] text-muted">{t({ id: `Hasil, ${info.hasil.length} baris`, en: `Result, ${info.hasil.length} ${info.hasil.length === 1 ? "row" : "rows"}` })}</p>
          <div className="min-h-[17.5em]">
            <Ganti k={pilih}>
              <table className="w-full text-left text-[0.92rem]">
                <thead><tr>{info.kolom.map((k) => <th key={k.id} scope="col" className="border-b border-rule py-1.5 pr-2.5 sm:pr-4 font-mono text-[0.82rem] font-normal text-muted last:pr-0 sm:last:pr-0">{t(k)}</th>)}</tr></thead>
                <tbody>
                  {info.hasil.map((baris, i) => (
                    <motion.tr key={i} initial={pilih ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: i * 0.05, duration: 0.18 }} className="border-b border-rule/60 align-baseline last:border-0">
                      {baris.map((sel, j) => (
                        <td key={j} className="py-[7px] pr-2.5 sm:pr-4 leading-snug last:pr-0 sm:last:pr-0">
                          {typeof sel === "string" ? <span className="font-mono text-[0.86rem]">{sel}</span>
                            : sel.ke ? <a href={`#${sel.ke}`} className="underline decoration-line underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">{t(sel.teks)}</a>
                            : <span className="text-muted">{t(sel.teks)}</span>}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </Ganti>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}

function Ganti({ k, children }: { k: NodeKey | null; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={k ?? "awal"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
