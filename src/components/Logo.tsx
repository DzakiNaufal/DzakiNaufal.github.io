import { motion } from "motion/react";

/** Logo DZ. Huruf D mengikuti warna teks supaya terlihat di mode gelap dan terang. */
export function Logo({ className }: { className?: string }) {
  return (
    <motion.svg viewBox="355 373 1222 1185" aria-hidden className={`overflow-visible ${className ?? ""}`} initial="rapat" whileHover="buka" whileTap="buka">
      <motion.path className="fill-ink" variants={{ rapat: { x: 0, y: 0 }, buka: { x: -70, y: -70 } }} d="M465 373L1438 373L1181 630L630 630L630 1089L355 1364L355 483Z" />
      <motion.path fill="#dc2626" variants={{ rapat: { x: 0, y: 0 }, buka: { x: 70, y: 70 } }} d="M1191 493L1577 493L1577 842L1118 1301L1577 1301L1577 1448L1467 1558L475 1558L1264 769L935 769Z" />
    </motion.svg>
  );
}
