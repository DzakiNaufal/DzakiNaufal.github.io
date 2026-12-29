import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { profil } from "../data/portfolio";
import { Wordmark } from "./Wordmark";

const Scene = lazy(() => import("./Scene"));
const tombol = "inline-flex min-h-11 items-center rounded-lg border px-[18px] text-[0.96rem] font-medium transition-colors";

/** Kalau browser tidak mendukung WebGL, halaman tetap jalan tanpa adegan 3D. */
class Aman extends Component<{ gagal: () => void; children: ReactNode }, { rusak: boolean }> {
  state = { rusak: false };
  static getDerivedStateFromError = () => ({ rusak: true });
  componentDidCatch() { this.props.gagal(); }
  render() { return this.state.rusak ? null : this.props.children; }
}
const adaWebGL = () => {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
};

export function Hero() {
  const { t } = useBahasa();
  const [tigaD, setTigaD] = useState<"tunggu" | "siap" | "tidak">("tunggu");
  useEffect(() => setTigaD(adaWebGL() ? "siap" : "tidak"), []);

  return (
    <header id="atas" className="overflow-x-clip scroll-mt-32 pt-[clamp(40px,5vw,64px)]">
      <div className="shell">
        <div className={`grid items-center gap-x-8 ${tigaD === "tidak" ? "" : "min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"}`}>
          <div>
            <Wordmark teks={profil.nama} />
            <p className="mt-5 mb-7 max-w-[36ch] text-[clamp(1.12rem,2.2vw,1.35rem)] leading-normal text-pretty text-muted">{t(profil.ringkas)}</p>
            <div className="flex flex-wrap gap-2.5">
              <a href="#proyek" className={`${tombol} border-ink bg-ink text-bg hover:border-acc hover:bg-acc`}>{t({ id: "Lihat proyek", en: "See projects" })}</a>
              <a href="#kontak" className={`${tombol} border-rule bg-card hover:border-line`}>{t({ id: "Kontak", en: "Contact" })}</a>
            </div>
          </div>
          {tigaD !== "tidak" && (
            <div className="relative mt-4 h-[330px] sm:h-[420px] min-[860px]:mt-0 min-[860px]:h-[520px]">
              {tigaD === "siap" && <Aman gagal={() => setTigaD("tidak")}><Suspense><Scene /></Suspense></Aman>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
