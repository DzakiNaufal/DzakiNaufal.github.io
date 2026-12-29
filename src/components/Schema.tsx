import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { awal, simpul, type Bidang, type NodeKey } from "../data/portfolio";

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

export function Schema({ onBidang }: { onBidang: (b: Bidang | null) => void }) {
  const { t } = useBahasa();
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
  }, []);

  const klik = (k: NodeKey) => {
    setPilih(k);
    onBidang(k === "db" || k === "web" ? k : null);
  };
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
    <div className="mt-[clamp(40px,6vw,72px)] grid overflow-hidden rounded-2xl border border-rule bg-card min-[960px]:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
      <div className="dots @container min-w-0 p-[clamp(18px,3.4vw,44px)]">
        <div ref={can} role="group" aria-label={t({ id: "Skema data interaktif tentang Dzakk", en: "Interactive data schema of Dzakk" })}
          className="relative @min-[540px]:grid @min-[540px]:grid-cols-[minmax(0,1fr)_148px_minmax(0,1fr)] @min-[540px]:items-start">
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
            {kolom("trpl", "prodi", "D4 TRPL")}
            {kolom("db", "basis_data", "true")}
            {kolom("web", "web", "true")}
          </div>
          <button ref={rel} type="button" aria-pressed={pilih === "rel"} onClick={() => klik("rel")}
            style={kawat ? { left: kawat.rel[0], top: kawat.rel[1] } : { visibility: "hidden" }}
            className="absolute min-h-10 -translate-1/2 rounded-[10px] border border-line bg-card px-3 text-[0.88rem] transition-colors hover:border-ink aria-pressed:border-acc aria-pressed:text-acc">
            mengerjakan
          </button>
          <div data-u="proyek" className={`${tabel} relative mt-[84px] ml-auto w-[76%] @min-[540px]:col-start-3 @min-[540px]:mt-14 @min-[540px]:w-full`}>
            {Judul({ k: "pr", children: "Proyek" })}
            {kunci(undefined, "id", "PK")}
            {kunci("fk", "dzakk_id", "FK")}
            {kolom("judul", "judul", "text")}
            {kolom("tahun", "tahun", "year")}
            {kolom("stack", "stack", "text")}
          </div>
        </div>
      </div>

      <div aria-live="polite" className="grid border-t border-rule min-[960px]:grid-rows-[2fr_3fr] min-[960px]:border-t-0 min-[960px]:border-l">
        <div className="min-h-[6.6em] px-[clamp(18px,2.4vw,28px)] py-[18px]">
          <p className="mb-1.5 text-[0.86rem] text-muted">Query</p>
          <Ganti k={pilih}><code className="font-mono text-[0.9rem] leading-relaxed wrap-anywhere text-acc">{info.sql}</code></Ganti>
        </div>
        <div className="min-h-[8.6em] border-t border-rule px-[clamp(18px,2.4vw,28px)] py-[18px]">
          <p className="mb-1.5 text-[0.86rem] text-muted">{t({ id: "Artinya", en: "Meaning" })}</p>
          <Ganti k={pilih}><p className="text-pretty min-[960px]:text-[1.1rem]">{t(info.arti)}</p></Ganti>
        </div>
      </div>
    </div>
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
