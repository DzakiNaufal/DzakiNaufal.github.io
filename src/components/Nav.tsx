import { useBahasa } from "../bahasa";
import { ui } from "../data/portfolio";

function gantiTema() {
  const root = document.documentElement;
  const terang = root.dataset.mode === "terang";
  if (terang) delete root.dataset.mode;
  else root.dataset.mode = "terang";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", terang ? "#1e2023" : "#e4e6e8");
  try {
    localStorage.setItem("dzakk-p2-theme", terang ? "dark" : "light");
  } catch {
    /* penyimpanan browser bisa saja diblokir */
  }
}

const butir = "flex min-h-12 items-center whitespace-nowrap text-muted transition-colors hover:text-ink";

export function Nav({ onBahasa }: { onBahasa: () => void }) {
  const { bahasa, t } = useBahasa();
  return (
    <nav aria-label={t({ id: "Navigasi", en: "Navigation" })} className="sticky top-0 z-10 bg-bg pt-[env(safe-area-inset-top,0px)]">
      <div className="shell flex justify-between text-[0.95rem] sm:gap-7">
        {(["proyek", "tentang", "keahlian", "kontak"] as const).map((k) => <a key={k} href={`#${k}`} className={butir}>{t(ui[k])}</a>)}
        <button type="button" onClick={onBahasa} aria-label={bahasa === "id" ? "EN, switch to English" : "ID, ganti ke Bahasa Indonesia"} className={`${butir} min-w-8 justify-center sm:ml-auto`}>
          {bahasa === "id" ? "EN" : "ID"}
        </button>
        <button type="button" onClick={gantiTema} aria-label={t(ui.gantiTema)} className={butir}>{t(ui.tema)}</button>
      </div>
    </nav>
  );
}
