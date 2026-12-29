import { useBahasa } from "../bahasa";
import { profil } from "../data/portfolio";

/** Mengubah [teks](#id) menjadi tautan di dalam halaman. */
const denganTautan = (teks: string) => teks.split(/(\[[^\]]+\]\(#[\w-]+\))/).map((x, i) => {
  const m = /^\[([^\]]+)\]\((#[\w-]+)\)$/.exec(x);
  return m ? <a key={i} href={m[2]} className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">{m[1]}</a> : x;
});

export function About() {
  const { t } = useBahasa();
  return (
    <section id="tentang" className="grid gap-x-[clamp(40px,8vw,120px)] gap-y-10 min-[860px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div>
        <h2 className="heading">{t({ id: "Tentang saya", en: "About me" })}</h2>
        <p className="mt-6 text-[clamp(1.45rem,3vw,1.95rem)] leading-[1.25] font-medium tracking-[-0.025em] text-balance">{t(profil.tentang[0])}</p>
        {profil.tentang.slice(1).map((p, i) => (
          <p key={p.id} className={`max-w-[60ch] text-pretty ${i === 0 ? "mt-6 text-[1.1rem] leading-[1.65]" : "mt-[18px] leading-relaxed text-muted"}`}>{denganTautan(t(p))}</p>
        ))}
      </div>
      <dl className="self-end">
        {profil.fakta.map(([k, v]) => (
          <div key={k.id} className="border-t border-rule py-[13px]">
            <dt className="text-[0.88rem] text-muted">{t(k)}</dt>
            <dd className="text-balance">{t(v)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
