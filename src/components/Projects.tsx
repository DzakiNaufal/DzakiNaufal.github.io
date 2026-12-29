import type { ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { proyek, ui } from "../data/portfolio";
import { Api } from "../demos/Api";
import { Er } from "../demos/Er";
import { Kasir } from "../demos/Kasir";
import { Ruang } from "../demos/Ruang";

// Proyek baru tanpa demo tetap tampil, hanya tanpa bagian kanan.
const demo: Record<string, () => ReactNode> = { "basis-data-transaksi": Er, kasir: Kasir, ruang: Ruang, "api-catatan": Api };

export function Projects() {
  const { t } = useBahasa();
  return (
    <section id="proyek" className="shell pt-16 sm:pt-24">
      <h2 className="judul-besar">{t(ui.proyek)}</h2>
      <p className="mt-3 max-w-[52ch] text-pretty text-muted">{t(ui.catatanDemo)}</p>
      <div className="mt-12 grid gap-24 sm:mt-14 sm:gap-36">
        {proyek.map((p) => {
          const Demo = demo[p.id];
          return (
            <article key={p.id} id={p.id} className="grid gap-x-16 gap-y-9 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-balance">{t(p.judul)}</h3>
                <p className="mt-3 max-w-[46ch] text-pretty text-muted">{t(p.deskripsi)}</p>
                <p className="mt-3">{t(p.alat)}</p>
                {p.kode && <a href={p.kode} aria-label={`${t(ui.kode)}: ${t(p.judul)}`} className="tautan mt-1 inline-flex min-h-11 items-center">{t(ui.kode)}</a>}
              </div>
              {Demo && <div className="min-w-0"><Demo /></div>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
