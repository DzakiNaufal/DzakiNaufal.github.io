import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { useBahasa } from "../bahasa";
import { kontak } from "../data/portfolio";

export function Contact() {
  const { t } = useBahasa();
  const [status, setStatus] = useState<"" | "ok" | "gagal">("");
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(kontak[0].teks);
      setStatus("ok");
    } catch {
      setStatus("gagal");
    }
    setTimeout(() => setStatus(""), 3500);
  };
  return (
    <section id="kontak" className="pb-[env(safe-area-inset-bottom,0px)]">
      <h2 className="heading">{t({ id: "Kontak", en: "Contact" })}</h2>
      <ul className="mt-6 divide-y divide-rule border-y border-rule">
        {kontak.map((k, i) => (
          <li key={k.href} className="flex items-center">
            <a href={k.href} className="group flex min-w-0 flex-1 items-center justify-between gap-4 py-5 text-[clamp(1.02rem,2.6vw,1.5rem)] leading-snug tracking-[-0.018em] transition-colors hover:text-acc">
              <span className="grid flex-1 gap-x-8 min-[680px]:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] min-[680px]:items-baseline">
                <span className="text-[1rem] tracking-normal text-muted">{k.nama}</span>
                <span className="wrap-anywhere">{k.teks}</span>
              </span>
              {i > 0 && <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden className="flex-none text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acc" />}
            </a>
            {i === 0 && (
              <button type="button" onClick={salin} aria-label={t({ id: "Salin email", en: "Copy email" })} title={t({ id: "Salin email", en: "Copy email" })}
                className="-mr-3 ml-2 grid size-11 flex-none place-items-center rounded-lg text-muted transition-colors hover:text-ink">
                {status === "ok" ? <Check size={20} strokeWidth={1.5} aria-hidden className="text-acc" /> : <Copy size={20} strokeWidth={1.5} aria-hidden />}
              </button>
            )}
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 min-h-6 text-[0.92rem] text-muted">
        {status === "ok" ? t({ id: "Email tersalin.", en: "Email copied." }) : status === "gagal" ? t({ id: "Tidak bisa menyalin. Tekan lama alamatnya.", en: "Couldn’t copy. Press and hold the address." }) : ""}
      </p>
    </section>
  );
}
