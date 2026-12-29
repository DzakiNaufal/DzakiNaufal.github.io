import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";

type Kolom = [nama: string, kunci?: "PK" | "FK", ke?: string];
const entitas: { nama: string; x: number; y: number; w: number; kolom: Kolom[] }[] = [
  { nama: "User", x: 1, y: 8, w: 72, kolom: [["id", "PK"], ["nama"], ["email"]] },
  { nama: "Transaction", x: 207, y: 8, w: 148, kolom: [["id", "PK"], ["user_id", "FK", "User"], ["tanggal"]] },
  { nama: "TransactionItems", x: 202, y: 164, w: 158, kolom: [["id", "PK"], ["transaction_id", "FK", "Transaction"], ["nama_barang"], ["jumlah"], ["harga"]] },
];

export function Er() {
  const { t } = useBahasa();
  const [i, setI] = useState(1);
  const e = entitas[i];
  return (
    <div className="grid items-start gap-x-12 gap-y-6 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 360 216" className="w-full overflow-visible" role="group" aria-label={t({ id: "Diagram ER transaksi, pilih entitas untuk melihat kolomnya", en: "Transaction ER diagram, choose an entity to see its columns" })}>
        <path d="M73 30H207M281 52V164" className="stroke-muted stroke-[1.5]" />
        <g className="fill-bg stroke-ink stroke-[1.5]"><path d="M90 30L140 6L190 30L140 54Z" /><path d="M231 108L281 84L331 108L281 132Z" /></g>
        <g className="fill-ink text-[13px]" textAnchor="middle" dominantBaseline="central">
          <text x={81} y={18}>1</text><text x={199} y={18}>N</text>
          <text x={140} y={30}>melakukan</text><text x={281} y={108}>memuat</text>
          <text x={291} y={68}>1</text><text x={292} y={149}>N</text>
        </g>
        {entitas.map((n, j) => (
          <g key={n.nama} role="button" tabIndex={0} aria-pressed={i === j} className="cursor-pointer outline-offset-4"
            onClick={() => setI(j)} onKeyDown={(k) => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); setI(j); } }}>
            <rect x={n.x} y={n.y} width={n.w} height={44} className={`stroke-[1.5] transition-colors ${i === j ? "fill-acc stroke-acc" : "fill-bg stroke-ink"}`} />
            <text x={n.x + n.w / 2} y={n.y + 23} textAnchor="middle" dominantBaseline="central" className={`text-[15px] font-semibold transition-colors ${i === j ? "fill-on-acc" : "fill-ink"}`}>{n.nama}</text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" className="min-h-[13.5em]">
        <p className="font-semibold">{e.nama}</p>
        <ul className="mt-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {e.kolom.map(([nama, kunci, ke], j) => (
              <motion.li key={e.nama + nama} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0, transition: { delay: j * 0.035 } }} className="flex gap-3 py-1">
                <span className={nama === "id" ? "underline underline-offset-4" : ""}>{nama}</span>
                {kunci && <span className="text-muted">{kunci === "PK" ? t({ id: "kunci primer", en: "primary key" }) : t({ id: `kunci asing ke ${ke}`, en: `foreign key to ${ke}` })}</span>}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
