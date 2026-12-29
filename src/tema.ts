import { flushSync } from "react-dom";

/** Mengganti tema dengan lingkaran yang membuka dari tombolnya. Ke gelap, lingkaran terang menutup kembali. */
export function gantiTema(tombol: HTMLElement, sesudah: (terang: boolean) => void) {
  const root = document.documentElement;
  const terang = root.dataset.mode !== "terang";
  const terapkan = () => {
    if (terang) root.dataset.mode = "terang";
    else delete root.dataset.mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", terang ? "#fbfbfc" : "#0c0d10");
    flushSync(() => sesudah(terang));
  };
  try {
    localStorage.setItem("dzakk-p2-theme", terang ? "light" : "dark");
  } catch {
    /* penyimpanan browser bisa saja diblokir */
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return terapkan();
  if (!document.startViewTransition) {
    // Browser lama: warnanya memudar pelan.
    root.classList.add("tema-pudar");
    terapkan();
    setTimeout(() => root.classList.remove("tema-pudar"), 450);
    return;
  }

  const b = tombol.getBoundingClientRect();
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  const jari = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const lingkar = [`circle(0px at ${x}px ${y}px)`, `circle(${jari}px at ${x}px ${y}px)`];
  root.classList.add("tema-ganti");
  root.classList.toggle("tema-tutup", !terang);
  const vt = document.startViewTransition(terapkan);
  vt.ready
    .then(() => root.animate({ clipPath: terang ? lingkar : lingkar.reverse() }, {
      duration: 620, easing: "cubic-bezier(.65,0,.2,1)", fill: "both",
      pseudoElement: `::view-transition-${terang ? "new" : "old"}(root)`,
    }))
    .catch(() => { /* transisi dilewati browser, temanya tetap berganti */ });
  vt.finished.finally(() => root.classList.remove("tema-ganti", "tema-tutup"));
}
