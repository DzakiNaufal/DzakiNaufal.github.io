import { MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { KonteksBahasa } from "./bahasa";
import { Bio } from "./components/Bio";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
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
  useEffect(() => setBahasa(bahasaAwal()), []);
  useEffect(() => { document.documentElement.lang = bahasa; }, [bahasa]);
  const ganti = () => {
    const b = bahasa === "id" ? "en" : "id";
    setBahasa(b);
    try { localStorage.setItem(KUNCI, b); } catch { /* sama seperti di atas */ }
  };

  return (
    <KonteksBahasa value={bahasa}>
      <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 480, damping: 38 }}>
        <Nav onBahasa={ganti} />
        <Hero />
        <main>
          <Projects />
          <Bio />
          <Contact />
        </main>
      </MotionConfig>
    </KonteksBahasa>
  );
}
