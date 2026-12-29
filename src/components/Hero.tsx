import { motion } from "motion/react";
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { profil, type Bidang } from "../data/portfolio";
import { Schema } from "./Schema";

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

export function Hero({ onBidang }: { onBidang: (b: Bidang | null) => void }) {
  const { t } = useBahasa();
  const [tigaD, setTigaD] = useState<"tunggu" | "siap" | "tidak">("tunggu");
  useEffect(() => setTigaD(adaWebGL() ? "siap" : "tidak"), []);

  return (
    <header className="glow pt-[clamp(40px,5vw,64px)]">
      <div className="shell">
        <div className={`grid items-center gap-x-8 ${tigaD === "tidak" ? "" : "min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"}`}>
          <div>
            <h1 aria-label={profil.nama} className="-ml-[0.05em] text-[clamp(4.4rem,19vw,8.5rem)] leading-[0.92] font-medium tracking-[-0.06em]">
              {[...profil.nama].map((h, i) => (
                <motion.span key={i} aria-hidden className="inline-block" initial={{ y: "0.4em", rotate: 6 }} animate={{ y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 210, damping: 15, delay: i * 0.06 }}>{h}</motion.span>
              ))}
            </h1>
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
        <Schema onBidang={onBidang} />
      </div>
    </header>
  );
}
