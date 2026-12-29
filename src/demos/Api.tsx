import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useBahasa } from "../bahasa";

const catatan = [
  { id: 1, judul: "Normalisasi sampai 3NF", isi: "Pisahkan kolom yang bergantung transitif." },
  { id: 2, judul: "Notasi Chen", isi: "Elips untuk atribut, belah ketupat untuk relasi." },
  { id: 3, judul: "Token API", isi: "Kirim lewat header Authorization." },
  { id: 4, judul: "Kunci asing", isi: "Tipe datanya sama dengan kunci primer." },
];

export function Api() {
  const { t } = useBahasa();
  const [cari, setCari] = useState("kunci");
  const q = cari.trim().toLowerCase();
  const hasil = catatan.filter((c) => (c.judul + " " + c.isi).toLowerCase().includes(q));
  return (
    <div>
      <label htmlFor="cari-catatan" className="font-semibold">{t({ id: "Cari catatan", en: "Search notes (in Indonesian)" })}</label>
      <input id="cari-catatan" value={cari} onChange={(e) => setCari(e.target.value)} autoComplete="off" spellCheck={false} placeholder={t({ id: "Misalnya: token", en: "For example: token" })}
        className="isian text-[1.35rem] placeholder:text-muted" />
      <div className="mt-6 min-h-[17em] font-mono text-[0.92rem] leading-[1.65]">
        <p className="wrap-anywhere">GET /catatan{q && `?cari=${encodeURIComponent(q)}`}</p>
        <p className="text-muted">200 OK, {hasil.length} {t({ id: "catatan", en: hasil.length === 1 ? "note" : "notes" })}</p>
        <div className="mt-4">
          <span>[</span>
          <AnimatePresence mode="popLayout" initial={false}>
            {hasil.map((c) => (
              <motion.div key={c.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pl-[2ch]">
                <p>{"{"} "id": {c.id},</p>
                <p className="pl-[2ch] wrap-anywhere">"judul": "{c.judul}",</p>
                <p className="pl-[2ch] wrap-anywhere">"isi": "{c.isi}" {"},"}</p>
              </motion.div>
            ))}
          </AnimatePresence>
          <span>]</span>
        </div>
      </div>
    </div>
  );
}
