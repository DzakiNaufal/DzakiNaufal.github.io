import { useBahasa } from "../bahasa";
import { keahlian, langkah, profil, ui } from "../data/portfolio";

export function Bio() {
  const { t } = useBahasa();
  return (
    <>
      <section id="tentang" className="shell pt-28 sm:pt-44">
        <h2 className="judul-besar">{t(ui.tentangSaya)}</h2>
        <div className="mt-7 grid gap-x-16 gap-y-7 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <p className="text-[clamp(1.25rem,2.1vw,1.6rem)] leading-[1.4] tracking-[-0.01em] text-pretty">{t(profil.tentang[0])}</p>
          <p className="max-w-[48ch] text-pretty text-muted">{t(profil.tentang[1])}</p>
        </div>
      </section>
      <div className="shell grid gap-x-16 gap-y-24 pt-28 sm:pt-44 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section id="cara-kerja">
          <h2 className="judul-besar max-w-[14ch]">{t(ui.cara)}</h2>
          <ol className="mt-9 grid gap-7">
            {langkah.map((l, i) => (
              <li key={l.judul.id} className="grid grid-cols-[2.2rem_minmax(0,1fr)] text-pretty">
                <span className="text-[1.35rem] leading-tight font-semibold text-muted tabular-nums">{i + 1}</span>
                <div><h3 className="text-[1.35rem] leading-tight font-semibold tracking-[-0.01em]">{t(l.judul)}</h3><p className="mt-1 text-muted">{t(l.isi)}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <section id="keahlian">
          <h2 className="judul-besar">{t(ui.keahlian)}</h2>
          <dl className="mt-9 grid gap-7">
            {keahlian.map((k) => (
              <div key={k.nama.id}><dt className="text-[1.35rem] leading-tight font-semibold tracking-[-0.01em]">{t(k.nama)}</dt><dd className="mt-1 max-w-[34ch] text-pretty text-muted">{t(k.isi)}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
