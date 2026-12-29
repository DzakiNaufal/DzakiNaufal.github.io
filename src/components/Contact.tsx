import { ArrowUpRight } from "lucide-react";
import { useBahasa } from "../bahasa";
import { kontak } from "../data/portfolio";

export function Contact() {
  const { t } = useBahasa();
  return (
    <section id="kontak" className="pb-[env(safe-area-inset-bottom,0px)]">
      <h2 className="heading">{t({ id: "Kontak", en: "Contact" })}</h2>
      <ul className="mt-6 divide-y divide-rule border-y border-rule">
        {kontak.map((k) => (
          <li key={k.href}>
            <a href={k.href} className="group flex items-center justify-between gap-4 py-5 text-[clamp(1.02rem,2.6vw,1.5rem)] leading-snug tracking-[-0.018em] transition-colors hover:text-acc">
              <span className="wrap-anywhere">{k.teks}</span>
              <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden className="flex-none text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acc" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
