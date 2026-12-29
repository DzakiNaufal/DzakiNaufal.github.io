import { MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { KonteksBahasa } from "./bahasa";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import type { Bahasa, Bidang } from "./data/portfolio";

const KUNCI = "dzakk-p2-lang";
function bahasaAwal(): Bahasa {
  try {
    const s = localStorage.getItem(KUNCI);
    if (s === "id" || s === "en") return s;
  } catch { /* penyimpanan browser bisa saja diblokir */ }
  return /^(id|in)\b/i.test(navigator.language || "id") ? "id" : "en";
}

export default function App() {
  const [bahasa, setBahasa] = useState<Bahasa>("id");
  useEffect(() => setBahasa(bahasaAwal()), []);
  useEffect(() => { document.documentElement.lang = bahasa; }, [bahasa]);
  const ganti = () => {
    const b = bahasa === "id" ? "en" : "id";
    setBahasa(b);
    try { localStorage.setItem(KUNCI, b); } catch { /* sama seperti di atas */ }
  };

  // Dipakai bersama: skema di atas dan tombol di bagian Proyek menyorot proyek yang sama.
  const [bidang, setBidang] = useState<Bidang | null>(null);
  return (
    <KonteksBahasa value={bahasa}>
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 420, damping: 36 }}>
      <Nav onBahasa={ganti} />
      <Hero onBidang={setBidang} />
      <main className="shell grid gap-[clamp(72px,10vw,128px)] py-[clamp(64px,9vw,112px)]">
        <About />
        <Projects bidang={bidang} onBidang={setBidang} />
        <Skills />
        <Process />
        <Contact />
      </main>
    </MotionConfig>
    </KonteksBahasa>
  );
}
