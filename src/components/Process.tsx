import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { useBahasa } from "../bahasa";
import { langkah } from "../data/portfolio";
import { Reveal } from "./Reveal";

// Dari kotak nomor ke kotak berikutnya: menurun di ponsel, menyamping di layar lebar.
const garis = "absolute top-10 bottom-0 left-[19px] w-px min-[860px]:top-[19px] min-[860px]:right-0 min-[860px]:bottom-auto min-[860px]:left-10 min-[860px]:h-px min-[860px]:w-auto";

function Garis({ maju, i }: { maju: MotionValue<number>; i: number }) {
  const n = langkah.length - 1;
  const isi = useTransform(maju, [i / n, (i + 1) / n], [0, 1]);
  return (
    <span aria-hidden>
      <span className={`${garis} bg-line`} />
      <motion.span className={`${garis} origin-top bg-acc min-[860px]:hidden`} style={{ scaleY: isi }} />
      <motion.span className={`${garis} hidden origin-left bg-acc min-[860px]:block`} style={{ scaleX: isi }} />
    </span>
  );
}

export function Process() {
  const { t } = useBahasa();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 100%"] }); // penuh begitu semua langkah terlihat
  const maju = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  // Nomor menyala saat garisnya sampai di sana.
  const [sampai, setSampai] = useState(0);
  useMotionValueEvent(maju, "change", (v) => setSampai(v < 0.02 ? 0 : 1 + Math.floor(v * (langkah.length - 1) + 0.03)));
  return (
    <Reveal id="cara-kerja">
      <h2 className="heading">{t({ id: "Cara saya mengerjakan proyek", en: "How I work on a project" })}</h2>
      <ol ref={ref} className="mt-9 grid min-[860px]:grid-cols-4">
        {langkah.map(({ judul, isi }, i) => (
          <li key={judul.id} className="relative pb-[30px] pl-[60px] last:pb-0 min-[860px]:pt-[60px] min-[860px]:pr-7 min-[860px]:pb-0 min-[860px]:pl-0">
            {i < langkah.length - 1 && <Garis maju={maju} i={i} />}
            <span className={`absolute top-0 left-0 grid size-10 place-items-center rounded-[10px] border bg-card font-mono text-[0.95rem] transition-colors duration-300 ${i < sampai ? "border-acc text-acc" : "border-line text-muted"}`}>{i + 1}</span>
            <h3 className="pt-2 text-[1.12rem] leading-snug font-medium tracking-[-0.012em]">{t(judul)}</h3>
            <p className="mt-1.5 max-w-[38ch] text-pretty text-muted">{t(isi)}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
