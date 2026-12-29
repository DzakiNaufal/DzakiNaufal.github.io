import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { useBahasa } from "../bahasa";
import { langkah } from "../data/portfolio";
import { Reveal } from "./Reveal";

const garis = "absolute top-0 bottom-[70px] left-[19px] w-px min-[860px]:top-[19px] min-[860px]:right-1/4 min-[860px]:bottom-auto min-[860px]:left-0 min-[860px]:h-px min-[860px]:w-auto";

export function Process() {
  const { t } = useBahasa();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const maju = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <Reveal id="cara-kerja">
      <h2 className="heading">{t({ id: "Cara saya mengerjakan proyek", en: "How I work on a project" })}</h2>
      <ol ref={ref} className="relative mt-9 grid min-[860px]:grid-cols-4">
        <li aria-hidden className={`${garis} bg-line`} />
        <motion.li aria-hidden className={`${garis} origin-top bg-acc min-[860px]:hidden`} style={{ scaleY: maju }} />
        <motion.li aria-hidden className={`${garis} hidden origin-left bg-acc min-[860px]:block`} style={{ scaleX: maju }} />
        {langkah.map(({ judul, isi }, i) => (
          <li key={judul.id} className="relative bg-bg pb-[30px] pl-[60px] [background-clip:content-box] last:pb-0 min-[860px]:pt-[60px] min-[860px]:pr-7 min-[860px]:pb-0 min-[860px]:pl-0">
            <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-[10px] border border-line bg-card font-mono text-[0.95rem] text-acc">{i + 1}</span>
            <h3 className="pt-2 text-[1.12rem] leading-snug font-medium tracking-[-0.012em]">{t(judul)}</h3>
            <p className="mt-1.5 max-w-[38ch] text-muted">{t(isi)}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
