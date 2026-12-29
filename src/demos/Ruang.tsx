import { motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";
import type { Teks } from "../data/portfolio";

const JAM0 = 8, N = 8, LAMA = 2;
const ruang: { nama: string; isi: [mulai: number, lama: number, acara: Teks][] }[] = [
  { nama: "A", isi: [[8, 2, { id: "Praktikum", en: "Lab class" }], [13, 2, { id: "Kuliah umum", en: "Guest lecture" }]] },
  { nama: "B", isi: [[10, 3, { id: "Rapat himpunan", en: "Club meeting" }]] },
  { nama: "C", isi: [[8, 3, { id: "Seminar", en: "Seminar" }], [14, 2, { id: "Ujian", en: "Exam" }]] },
];
const jam = (j: number) => `${String(j).padStart(2, "0")}.00`;
const kiri = (j: number) => `${((j - JAM0) / N) * 100}%`;

export function Ruang() {
  const { t } = useBahasa();
  const namaRuang = (n: string) => t({ id: `Ruang ${n}`, en: `Room ${n}` });
  const [aju, setAju] = useState({ r: 1, j: 11 });
  const bentrok = ruang[aju.r].isi.find(([m, l]) => aju.j < m + l && aju.j + LAMA > m);
  const waktu = `${namaRuang(ruang[aju.r].nama)}, ${jam(aju.j)}–${jam(aju.j + LAMA)}`;
  const selesai = bentrok && `${jam(bentrok[0])}–${jam(bentrok[0] + bentrok[1])}`;

  return (
    <div>
      <div aria-hidden className="relative ml-[4.6rem] h-7 text-[0.9rem] text-muted tabular-nums">
        {[8, 10, 12, 14].map((j) => <span key={j} className="absolute" style={{ left: kiri(j) }}>{jam(j)}</span>)}
      </div>
      <div className="grid gap-[3px]">
        {ruang.map((r, i) => (
          <div key={r.nama} className="flex items-center">
            <span className="w-[4.6rem] flex-none">{namaRuang(r.nama)}</span>
            <div className="relative grid h-[60px] flex-1 grid-cols-8 bg-sunk">
              {Array.from({ length: N }, (_, c) => {
                const j = Math.min(JAM0 + c, JAM0 + N - LAMA);
                return <button key={c} type="button" onClick={() => setAju({ r: i, j })} aria-label={t({ id: `Ajukan Ruang ${r.nama} pukul ${jam(j)}`, en: `Request Room ${r.nama} at ${jam(j)}` })} className="border-l border-bg transition-colors hover:bg-rule" />;
              })}
              {r.isi.map(([m, l, a]) => (
                <span key={a.id} className="pointer-events-none absolute inset-y-[3px] flex items-center overflow-hidden bg-rule px-2 text-[0.9rem] leading-tight" style={{ left: kiri(m), width: `calc(${(l / N) * 100}% - 3px)` }}>{t(a)}</span>
              ))}
              {aju.r === i && (
                <motion.span layoutId="aju" className="pointer-events-none absolute inset-y-0 border-[3px] border-acc" style={{ left: kiri(aju.j), width: `${(LAMA / N) * 100}%` }}>
                  <span className={`absolute inset-0 bg-acc transition-opacity ${bentrok ? "opacity-25" : "opacity-100"}`} />
                </motion.span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 min-h-[3.2em] text-pretty">
        <span className="font-semibold">{waktu}. </span>
        {bentrok
          ? t({ id: `Bentrok dengan ${bentrok[2].id}, ${selesai}. Pilih jam atau ruang lain.`, en: `Clashes with ${bentrok[2].en}, ${selesai}. Pick another time or room.` })
          : t({ id: "Kosong, bisa diajukan ke admin.", en: "Free, ready to send to an admin." })}
      </p>
    </div>
  );
}
