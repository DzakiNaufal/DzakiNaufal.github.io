import { useState } from "react";
import { useBahasa } from "../bahasa";
import { profil, ui } from "../data/portfolio";

export function Contact() {
  const { t } = useBahasa();
  const [status, setStatus] = useState<"" | "tersalin" | "gagalSalin">("");
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(profil.email);
      setStatus("tersalin");
    } catch {
      setStatus("gagalSalin");
    }
    setTimeout(() => setStatus(""), 4000);
  };
  return (
    <section id="kontak" className="shell pt-28 pb-[calc(72px+env(safe-area-inset-bottom,0px))] sm:pt-44">
      <h2 className="judul-besar">{t(ui.kontak)}</h2>
      <p className="mt-6"><a href={`mailto:${profil.email}`} className="tautan text-[clamp(1.35rem,4.6vw,3rem)] leading-snug font-semibold tracking-[-0.025em] wrap-anywhere">{profil.email}</a></p>
      <div className="mt-5 flex flex-wrap gap-x-8">
        <button type="button" onClick={salin} aria-live="polite" className="tautan min-h-11">{t(status ? ui[status] : ui.salin)}</button>
        <a href={profil.github} className="tautan inline-flex min-h-11 items-center">github.com/DzakiNaufal</a>
      </div>
    </section>
  );
}
