import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Bagian naik sedikit ke tempatnya saat digulir. Isinya selalu terbaca, tidak pernah disembunyikan. */
export function Reveal({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id}>
      <motion.div initial={{ y: 36 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ type: "spring", stiffness: 120, damping: 22 }}>
        {children}
      </motion.div>
    </section>
  );
}
