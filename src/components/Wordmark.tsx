import { motion, useScroll, useTransform } from "motion/react";
import { useState } from "react";

/* Nama dipotong dua garis miring jadi tiga bagian, seperti huruf D di logo.
   Angka clip adalah persen tinggi: tepi kiri dan kanan tiap potongan. */
const POTONG = [
  { clip: "polygon(-10% -20%, 110% -20%, 110% 34%, -10% 52%)", geser: 0.022, gulir: 80 },
  { clip: "polygon(-10% 54.4%, 110% 36.4%, 110% 80%, -10% 72%)", geser: -0.018, gulir: -60 },
  { clip: "polygon(-10% 74.4%, 110% 82.4%, 110% 130%, -10% 130%)", geser: 0.01, gulir: 40 },
];

function Potongan({ teks, i, rapat }: { teks: string; i: number; rapat: boolean }) {
  const p = POTONG[i];
  const { scrollY } = useScroll();
  // Potongannya makin renggang saat halaman digulir.
  const x = useTransform(scrollY, [0, 520], [0, p.gulir]);
  return (
    <motion.span aria-hidden style={{ x }} className={`block ${i ? "absolute inset-0" : ""}`}>
      <motion.span className="block" style={{ clipPath: p.clip }} initial={{ x: `${p.geser * 16}em` }} animate={{ x: `${rapat ? 0 : p.geser}em` }}
        transition={{ type: "spring", stiffness: 150, damping: 17, delay: rapat ? 0 : i * 0.05 }}>
        {teks}
      </motion.span>
    </motion.span>
  );
}

export function Wordmark({ teks }: { teks: string }) {
  const [rapat, setRapat] = useState(false);
  return (
    <h1 aria-label={teks} onPointerEnter={() => setRapat(true)} onPointerLeave={() => setRapat(false)}
      className="relative -ml-[0.05em] w-fit cursor-default text-[clamp(5.6rem,28.5vw,8.6rem)] leading-[0.95] font-semibold tracking-[-0.045em] select-none min-[860px]:text-[clamp(8rem,12.6vw,10.2rem)]">
      {POTONG.map((_, i) => <Potongan key={i} teks={teks} i={i} rapat={rapat} />)}
    </h1>
  );
}
