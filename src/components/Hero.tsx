import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";
import { awal, profil, proyek, simpul, ui, type NodeKey } from "../data/portfolio";

const Diagram = lazy(() => import("./Diagram"));
const kunci = Object.keys(simpul) as NodeKey[];

/** Kalau browser tidak mendukung WebGL, diagram diganti deretan tombol biasa. */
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
  const { bahasa, t } = useBahasa();
  const [tigaD, setTigaD] = useState<"tunggu" | "siap" | "tidak">("tunggu");
  const [pilih, setPilih] = useState<NodeKey | null>(null);
  useEffect(() => setTigaD(adaWebGL() ? "siap" : "tidak"), []);
  const s = pilih ? simpul[pilih] : null;
  const terkait = s?.terkait ? proyek.filter((p) => p.bidang.includes(s.terkait!)) : [];

  return (
    <header>
      <div className="shell pt-8 sm:pt-12">
        <div className="max-w-[25ch] text-[clamp(1.75rem,4.4vw,3.1rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-pretty">
          <h1 className="inline">{profil.nama}. </h1>
          <p className="inline">{t(profil.siapa)} </p>
          <p className="inline text-muted">{t(profil.ringkas)}</p>
        </div>
      </div>

      {tigaD !== "tidak" && (
        <div className="relative h-[540px] sm:h-[min(620px,72vh)]">
          {tigaD === "siap" && (
            <Aman gagal={() => setTigaD("tidak")}>
              <Suspense><Diagram pilih={pilih} onPilih={setPilih} bahasa={bahasa} /></Suspense>
            </Aman>
          )}
        </div>
      )}
      <div className="shell">
        {/* Jalur papan ketik dan pembaca layar untuk diagram 3D */}
        <div role="group" aria-label={t(ui.diagram)} className={tigaD === "tidak" ? "flex flex-wrap gap-2 py-10" : "sr-only"}>
          {kunci.map((k) => (
            <button key={k} type="button" aria-pressed={pilih === k} onClick={() => setPilih(k)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPilih(k)}
              className="min-h-11 bg-sunk px-4 aria-pressed:bg-acc aria-pressed:text-on-acc">{t(simpul[k].teks)}</button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-[6.4em] max-w-[58ch] sm:min-h-[3.2em]">
          <p className="text-pretty">{t(s?.arti ?? awal)}</p>
          {terkait.length > 0 && (
            <p className="mt-1 text-pretty">
              {t(ui.terkait)}
              {terkait.map((p, i) => <span key={p.id}>{i > 0 && ", "}<a href={`#${p.id}`} className="tautan">{t(p.judul)}</a></span>)}.
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
