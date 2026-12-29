import { useBahasa } from "../bahasa";
import { profil } from "../data/portfolio";

export function About() {
  const { t } = useBahasa();
  return (
    <section id="tentang" className="grid gap-x-[clamp(40px,8vw,120px)] gap-y-10 min-[860px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div>
        <h2 className="heading">{t({ id: "Tentang saya", en: "About me" })}</h2>
        <p className="mt-6 text-[clamp(1.18rem,2.2vw,1.42rem)] leading-normal tracking-[-0.012em] text-pretty">{t(profil.tentang[0])}</p>
        <p className="mt-[18px] max-w-[60ch] leading-relaxed text-pretty text-muted">{t(profil.tentang[1])}</p>
      </div>
      <dl className="self-end">
        {profil.fakta.map(([k, v]) => (
          <div key={k.id} className="border-t border-rule py-[13px]">
            <dt className="text-[0.88rem] text-muted">{t(k)}</dt>
            <dd>{t(v)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
