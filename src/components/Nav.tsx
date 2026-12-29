import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useBahasa } from "../bahasa";
import { kontak, menu } from "../data/portfolio";
import { gantiTema } from "../tema";
import { Logo } from "./Logo";

const ikon = "grid size-11 flex-none place-items-center rounded-lg text-muted transition-colors hover:text-ink";

/** Bulan yang berubah jadi matahari. */
function IkonTema({ terang }: { terang: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
      <mask id="sabit"><rect width="24" height="24" fill="#fff" stroke="none" />
        <motion.circle r="7.5" fill="#000" stroke="none" initial={false} animate={terang ? { cx: 30, cy: -4 } : { cx: 17, cy: 8 }} /></mask>
      <motion.circle cx="12" cy="12" fill="currentColor" stroke="none" mask="url(#sabit)" initial={false} animate={{ r: terang ? 4.6 : 8.5 }} />
      <motion.path d="M12 1.8v2M12 20.200v2M1.800 12h2M20.200 12h2M4.800 4.800l1.400 1.400M17.800 17.800l1.400 1.400M4.800 19.200l1.400-1.400M17.800 6.200l1.400-1.400" style={{ originX: 0.5, originY: 0.5 }}
        initial={false} animate={terang ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.4, rotate: -60 }} />
    </svg>
  );
}

export function Nav({ onBahasa }: { onBahasa: () => void }) {
  const { bahasa, t } = useBahasa();
  const [aktif, setAktif] = useState("");
  const [buka, setBuka] = useState(false);
  const [turun, setTurun] = useState(false);
  const [terang, setTerang] = useState(false);
  const tombolMenu = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const maju = useSpring(scrollYProgress, { stiffness: 420, damping: 48, restDelta: 0.0005 });
  useMotionValueEvent(scrollY, "change", (y) => setTurun(y > 12));

  useEffect(() => {
    setTerang(document.documentElement.dataset.mode === "terang");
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
  useEffect(() => {
    if (!buka) return;
    const tutup = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setBuka(false);
      tombolMenu.current?.focus();
    };
    const lebar = matchMedia("(min-width: 760px)");
    const sembunyi = () => setBuka(false);
    addEventListener("keydown", tutup);
    lebar.addEventListener("change", sembunyi);
    return () => { removeEventListener("keydown", tutup); lebar.removeEventListener("change", sembunyi); };
  }, [buka]);

  return (
    <nav aria-label={t({ id: "Navigasi", en: "Navigation" })}
      className={`sticky top-0 z-20 border-b bg-bg pt-[env(safe-area-inset-top,0px)] transition-[border-color] duration-300 ${turun || buka ? "border-rule" : "border-transparent"}`}>
      <div className="shell flex h-16 items-center justify-between gap-3 min-[760px]:grid min-[760px]:grid-cols-[1fr_auto_1fr]">
        <a href="#atas" onClick={() => setBuka(false)} className="group flex items-center gap-3 justify-self-start" aria-label={t({ id: "Dzaki Naufal, ke atas", en: "Dzaki Naufal, back to top" })}>
          <Logo className="h-[30px] w-[31px]" />
          <span className="text-[0.98rem] font-medium tracking-[-0.01em]">Dzaki Naufal</span>
        </a>

        <div className="hidden rounded-[11px] border border-rule bg-card p-[3px] min-[760px]:flex">
          {menu.map(([id, teks]) => (
            <a key={id} href={`#${id}`} aria-current={aktif === id ? "location" : undefined}
              className="relative flex h-9 items-center rounded-lg px-3.5 text-[0.9rem] text-muted transition-colors hover:text-ink focus-visible:-outline-offset-2 aria-[current]:text-ink">
              {aktif === id && <motion.span layoutId="nav" className="absolute inset-0 rounded-lg bg-raise" />}
              <span className="relative">{t(teks)}</span>
            </a>
          ))}
        </div>

        <div className="-mr-3 flex items-center justify-self-end">
          <button type="button" onClick={onBahasa} aria-label={bahasa === "id" ? "ID EN, switch to English" : "ID EN, ganti ke Bahasa Indonesia"}
            className="flex h-11 items-center gap-1.5 rounded-lg px-2.5 text-[0.88rem] text-muted transition-colors hover:text-ink">
            {(["id", "en"] as const).map((b) => <span key={b} className={bahasa === b ? "font-medium text-ink" : ""}>{b.toUpperCase()}</span>)}
          </button>
          <button type="button" onClick={(e) => gantiTema(e.currentTarget, setTerang)} aria-label={terang ? t({ id: "Ganti ke mode gelap", en: "Switch to dark mode" }) : t({ id: "Ganti ke mode terang", en: "Switch to light mode" })} className={ikon}>
            <IkonTema terang={terang} />
          </button>
          <button ref={tombolMenu} type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls="menu-hp" aria-label={buka ? t({ id: "Tutup menu", en: "Close menu" }) : t({ id: "Buka menu", en: "Open menu" })} className={`${ikon} min-[760px]:hidden`}>
            <span aria-hidden className="relative block h-[14px] w-[19px]">
              <motion.span className="absolute inset-x-0 top-[3px] h-[1.75px] rounded-full bg-current" initial={false} animate={buka ? { y: 3, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute inset-x-0 top-[9px] h-[1.75px] rounded-full bg-current" initial={false} animate={buka ? { y: -3, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>

      {/* Garis kemajuan: seberapa jauh halaman sudah dibaca. */}
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-acc" style={{ scaleX: maju }} />

      <AnimatePresence>
        {buka && (
          <motion.div id="menu-hp" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.32, ease: [0.65, 0, 0.2, 1] }}
            className="absolute inset-x-0 top-full flex h-[calc(100dvh-64px-env(safe-area-inset-top,0px))] flex-col justify-between overflow-y-auto overscroll-contain bg-bg pb-[calc(28px+env(safe-area-inset-bottom,0px))]">
            <ul className="shell pt-5">
              {menu.map(([id, teks], i) => (
                <motion.li key={id} initial={{ x: -18 }} animate={{ x: 0 }} transition={{ delay: 0.04 + i * 0.035 }} className="border-b border-rule">
                  <a href={`#${id}`} onClick={() => setBuka(false)} className={`flex min-h-16 items-center text-[1.75rem] font-medium tracking-[-0.03em] ${aktif === id ? "text-acc" : ""}`}>{t(teks)}</a>
                </motion.li>
              ))}
            </ul>
            <div className="shell pt-6">
              {kontak.map((k) => <a key={k.href} href={k.href} className="flex min-h-11 items-center text-muted">{k.nama === "Instagram" ? `Instagram ${k.teks}` : k.teks}</a>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
