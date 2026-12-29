import { MotionConfig } from "motion/react";
import { useLayoutEffect, useState } from "react";
import { KonteksBahasa } from "./bahasa";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Schema } from "./components/Schema";
import { Skills } from "./components/Skills";
import type { Bahasa } from "./data/portfolio";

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
  useLayoutEffect(() => setBahasa(bahasaAwal()), []);
  useLayoutEffect(() => {
    const el = document.documentElement;
    el.lang = bahasa;
    document.title = bahasa === "id" ? "Dzakk – Portofolio" : "Dzakk – Portfolio";
    if (bahasa === bahasaAwal()) el.classList.remove("ganti-bahasa"); // dipasang di index.html
  }, [bahasa]);
  const ganti = () => {
    const b = bahasa === "id" ? "en" : "id";
    setBahasa(b);
    try { localStorage.setItem(KUNCI, b); } catch { /* sama seperti di atas */ }
  };

  return (
    <KonteksBahasa value={bahasa}>
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 420, damping: 36 }}>
      <Nav onBahasa={ganti} />
      <Hero />
      <main className="shell grid grid-cols-[minmax(0,1fr)] gap-[clamp(72px,10vw,128px)] py-[clamp(64px,9vw,112px)]">
        <Projects />
        <Schema />
        <About />
        <Skills />
        <Process />
        <Contact />
      </main>
    </MotionConfig>
    </KonteksBahasa>
  );
}
