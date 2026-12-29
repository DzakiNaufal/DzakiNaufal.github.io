import { Contrast } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useBahasa } from "../bahasa";
import { menu } from "../data/portfolio";

function gantiTema() {
  const root = document.documentElement;
  const terang = root.dataset.mode === "terang";
  if (terang) delete root.dataset.mode;
  else root.dataset.mode = "terang";
  try {
    localStorage.setItem("dzakk-p2-theme", terang ? "dark" : "light");
  } catch {
    /* penyimpanan browser bisa saja diblokir */
  }
}

export function Nav({ onBahasa }: { onBahasa: () => void }) {
  const { bahasa, t } = useBahasa();
  const [aktif, setAktif] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => setAktif((a) => (e.isIntersecting ? e.target.id : a === e.target.id ? "" : a))),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    menu.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label={t({ id: "Navigasi", en: "Navigation" })} className="sticky top-0 z-10 border-b border-rule bg-bg pt-[env(safe-area-inset-top,0px)]">
      <div className="shell flex items-center gap-2 py-1.5">
        <div className="no-bar -ml-3 flex min-w-0 flex-1 overflow-x-auto">
          {menu.map(([id, teks]) => (
            <a key={id} href={`#${id}`} aria-current={aktif === id ? "location" : undefined}
              className="relative flex-none rounded-lg px-3 py-2.5 text-[0.92rem] text-muted transition-colors hover:text-ink focus-visible:-outline-offset-2 aria-[current]:text-ink">
              {aktif === id && <motion.span layoutId="nav" className="absolute inset-x-0 inset-y-1 rounded-lg bg-raise" />}
              <span className="relative">{t(teks)}</span>
            </a>
          ))}
        </div>
        <button type="button" onClick={onBahasa} aria-label={bahasa === "id" ? "EN, switch to English" : "ID, ganti ke Bahasa Indonesia"}
          className="grid size-11 flex-none place-items-center rounded-lg text-[0.92rem] text-muted transition-colors hover:text-ink">{bahasa === "id" ? "EN" : "ID"}</button>
        <button type="button" onClick={gantiTema} aria-label={t({ id: "Ganti tema", en: "Switch theme" })} title={t({ id: "Ganti tema", en: "Switch theme" })}
          className="-mr-3 grid size-11 flex-none place-items-center rounded-lg text-muted transition-colors hover:text-ink">
          <Contrast size={18} strokeWidth={1.75} aria-hidden />
        </button>
      </div>
    </nav>
  );
}
