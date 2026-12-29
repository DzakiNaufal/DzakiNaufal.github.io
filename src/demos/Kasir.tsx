import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";

const menu: [string, number][] = [["Kopi susu", 18000], ["Es teh", 8000], ["Roti bakar", 15000], ["Nasi goreng", 22000], ["Mi rebus", 14000], ["Air mineral", 5000]];
const rp = (n: number) => n.toLocaleString("id-ID");

export function Kasir() {
  const { t } = useBahasa();
  const [isi, setIsi] = useState<Record<string, number>>({ "Kopi susu": 2, "Roti bakar": 1 });
  const ubah = (n: string, d: number) => setIsi((s) => {
    const { [n]: q = 0, ...sisa } = s;
    if (q + d <= 0) return sisa;
    return n in s ? { ...s, [n]: q + d } : { ...s, [n]: 1 };
  });
  const baris = Object.entries(isi);
  const harga = Object.fromEntries(menu);
  const total = baris.reduce((j, [n, q]) => j + harga[n] * q, 0);

  return (
    <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,290px)] sm:gap-10">
      <div className="grid grid-cols-2 gap-[3px]">
        {menu.map(([n, h]) => (
          <motion.button key={n} type="button" onClick={() => ubah(n, 1)} whileTap={{ scale: 0.95 }} aria-label={t({ id: `Tambah ${n}, Rp${rp(h)}`, en: `Add ${n}, Rp${rp(h)}` })}
            className="flex min-h-[84px] flex-col justify-between bg-sunk p-3 text-left transition-colors hover:bg-rule">
            <span className="leading-tight font-semibold">{n}</span><span className="text-muted">{rp(h)}</span>
          </motion.button>
        ))}
      </div>
      <motion.div layout className="sobek bg-[#fbfbfa] px-5 pt-5 pb-8 text-[#17191b]">
        <motion.p layout="position" className="font-semibold">{t({ id: "Struk", en: "Receipt" })}</motion.p>
        <ul className="mt-2 min-h-[92px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {baris.map(([n, q]) => (
              <motion.li key={n} layout="position" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <button type="button" onClick={() => ubah(n, -1)} aria-label={t({ id: `Kurangi ${n}, sekarang ${q}`, en: `Remove one ${n}, now ${q}` })} className="group flex min-h-11 w-full items-center gap-2 text-left">
                  <span className="w-5 tabular-nums">{q}</span><span className="flex-1 decoration-2 group-hover:line-through">{n}</span><span className="tabular-nums">{rp(harga[n] * q)}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {!baris.length && <li className="py-2.5 text-[#5b6067]">{t({ id: "Belum ada pesanan. Pilih menu untuk menambah.", en: "No orders yet. Pick something from the menu." })}</li>}
        </ul>
        <motion.p layout="position" aria-live="polite" className="mt-2 flex justify-between border-t-2 border-[#17191b] pt-3 text-[1.35rem] font-semibold">
          <span>Total</span><span className="tabular-nums">Rp{rp(total)}</span>
        </motion.p>
        <motion.p layout="position" className="mt-1 text-[0.9rem] text-[#5b6067]">{t({ id: "Sentuh barang di struk untuk mengurangi.", en: "Tap an item on the receipt to remove one." })}</motion.p>
      </motion.div>
    </div>
  );
}
