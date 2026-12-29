import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { useBahasa } from "../bahasa";

const kotak = "fill-raise stroke-line";
const sorot = "fill-acc/20 stroke-acc";
const T = ({ x, y, c = "fill-ink", children }: { x: number; y: number; c?: string; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className={`text-[13px] ${c}`}>{children}</text>
);
const M = ({ x, y, c = "fill-ink", children }: { x: number; y: number; c?: string; children: ReactNode }) => (
  <text x={x} y={y} dominantBaseline="central" className={`font-mono text-[13px] ${c}`}>{children}</text>
);
const Entitas = ({ x, y, w, children }: { x: number; y: number; w: number; children: string }) => (
  <><rect x={x} y={y} width={w} height={40} rx={7} className={kotak} /><T x={x + w / 2} y={y + 20}>{children}</T></>
);
const Relasi = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <>
    <path d={`M${x - 42} ${y}L${x} ${y - 21}L${x + 42} ${y}L${x} ${y + 21}Z`} className="fill-raise stroke-acc" />
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="fill-ink text-[11px]">{children}</text>
  </>
);
const Atribut = ({ x, y }: { x: number; y: number }) => (
  <><ellipse cx={x} cy={y} rx={30} ry={16} className={kotak} /><T x={x} y={y} c="fill-ink underline">id</T></>
);
const Slot = ({ x, y, w, c = kotak }: { x: number; y: number; w: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={28} rx={6} className={c} />
);

// `main` naik tiap kali gambar diputar. Nilai 0 berarti diam di keadaan akhir.
type Gerak = { main: number };
const dari = <V,>(main: number, v: V) => (main ? v : false);

const DiagramER = ({ main }: Gerak) => {
  const { t } = useBahasa();
  return (
  <>
    {["M66 70V104", "M104 50H200", "M255 70V140", "M176 160H134"].map((d, i) => (
      <motion.path key={d} d={d} className="fill-none stroke-line" initial={dari(main, { pathLength: 0 })} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: i * 0.22 }} />
    ))}
    <Relasi x={152} y={50}>{t({ id: "melakukan", en: "makes" })}</Relasi><Relasi x={255} y={105}>{t({ id: "memuat", en: "contains" })}</Relasi>
    <Entitas x={28} y={30} w={76}>User</Entitas>
    <Entitas x={200} y={30} w={110}>Transaction</Entitas>
    <Entitas x={176} y={140} w={150}>TransactionItems</Entitas>
    <Atribut x={66} y={112} /><Atribut x={104} y={160} />
  </>
  );
};

const Kasir = ({ main }: Gerak) => {
  const pesan = [[4, 44], [0, 34], [1, 50]];
  return (
    <>
      <rect x={34} y={32} width={206} height={146} rx={12} className={kotak} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 48 + (i % 3) * 60, y = 46 + (i > 2 ? 62 : 0), urut = pesan.findIndex(([p]) => p === i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={52} height={54} rx={7} className="fill-bg stroke-rule" />
            {urut >= 0 && (
              <motion.rect x={x} y={y} width={52} height={54} rx={7} className={sorot} initial={dari(main, { opacity: 0 })}
                animate={{ opacity: urut === 2 ? 1 : main ? [0, 1, 0] : 0 }} transition={{ duration: urut === 2 ? 0.2 : 0.55, delay: 0.2 + urut * 0.5 }} />
            )}
            <rect x={x + 8} y={y + 40} width={26} height={5} rx={2} className="fill-line" />
          </g>
        );
      })}
      <path d="M218 54h108v128l-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8z" className="fill-card stroke-line" />
      {pesan.map(([p, w], i) => (
        <motion.g key={p} className="fill-muted" initial={dari(main, { opacity: 0, y: -8 })} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 + i * 0.5, duration: 0.25 }}>
          <rect x={232} y={74 + i * 17} width={w} height={6} rx={2} /><rect x={292} y={74 + i * 17} width={20} height={6} rx={2} />
        </motion.g>
      ))}
      <path d="M232 129h80" strokeDasharray="3 4" className="stroke-line" />
      <T x={248} y={148}>Total</T>
      <motion.rect x={270} y={143} width={42} height={10} rx={3} className="fill-acc" style={{ originX: 1 }} initial={dari(main, { scaleX: 0 })}
        animate={{ scaleX: main ? [0, 0.4, 0.4, 0.7, 0.7, 1] : 1 }} transition={{ duration: 1.25, delay: 0.32, times: [0, 0.1, 0.4, 0.5, 0.8, 0.9] }} />
    </>
  );
};

/** Pengajuan yang bentrok digeser ke jam kosong, lalu disetujui. */
const Jadwal = ({ main }: Gerak) => {
  const { t } = useBahasa();
  const w = { duration: 0.45, delay: 1, ease: [0.3, 0, 0.1, 1] as const };
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${96 + i * 60} 28V184`} className="stroke-rule" />)}
      {["A", "B", "C"].map((r, i) => <T key={r} x={54} y={58 + i * 50} c="fill-muted">{t({ id: `Ruang ${r}`, en: `Room ${r}` })}</T>)}
      <Slot x={96} y={44} w={110} /><Slot x={246} y={44} w={78} />
      <Slot x={96} y={94} w={132} />
      <Slot x={96} y={144} w={64} /><Slot x={186} y={144} w={138} />
      <motion.g initial={dari(main, { x: -62, y: -12 })} animate={{ x: 0, y: 0 }} transition={w}>
        <rect x={240} y={94} width={84} height={28} rx={6} className="fill-bg" /><Slot x={240} y={94} w={84} c={sorot} />
        {main > 0 && <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.12, delay: 1.1 }}><T x={282} y={108} c="fill-acc">{t({ id: "Bentrok", en: "Clash" })}</T></motion.g>}
        <motion.g initial={dari(main, { opacity: 0 })} animate={{ opacity: 1 }} transition={{ duration: 0.15, delay: main ? 1.35 : 0 }}><T x={282} y={108} c="fill-acc">{t({ id: "Disetujui", en: "Approved" })}</T></motion.g>
      </motion.g>
    </>
  );
};

const Api = ({ main }: Gerak) => {
  const { t } = useBahasa();
  const alamat = t({ id: "/catatan", en: "/notes" });
  return (
  <>
    {[["POST", alamat, "201"], ["GET", alamat + t({ id: "?cari=", en: "?search=" }), "200"], ["PUT", `${alamat}/{id}`, "200"]].map(([m, p, s], i) => (
      <g key={m}>
        <rect x={28} y={27 + i * 58} width={304} height={40} rx={8} className={kotak} />
        <M x={42} y={47 + i * 58} c="fill-acc">{m}</M><M x={92} y={47 + i * 58}>{p}</M>
        <motion.g initial={dari(main, { opacity: 0, x: 8 })} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.4, duration: 0.25 }}><M x={294} y={47 + i * 58} c="fill-muted">{s}</M></motion.g>
      </g>
    ))}
  </>
  );
};

/** Tiga lapisan dari adegan 3D di pembuka, disusun dari bawah. */
const Lapisan = ({ main }: Gerak) => (
  <>
    {[0, 1, 2].map((i) => {
      const y = 152 - i * 44;
      return (
        <motion.g key={i} initial={dari(main, { opacity: 0, y: -26 })} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 170, damping: 19, delay: 0.1 + i * 0.22 }}>
          <path d={`M180 ${y - 34}L276 ${y}L180 ${y + 34}L84 ${y}Z`} className={i === 2 ? sorot : kotak} />
          {i === 0 && [[180, -14], [152, -4], [208, -4], [180, 6], [124, 0], [236, 0], [152, 10], [208, 10]].map(([x, d]) => <path key={`${x}${d}`} d={`M${x} ${y + d - 4}l11 4-11 4-11-4z`} className={x === 208 && d === 10 ? "fill-acc" : "fill-line"} />)}
          {i === 1 && <><path d={`M132 ${y}H228M156 ${y - 9}L204 ${y + 9}M204 ${y - 9}L156 ${y + 9}`} className="stroke-line" /><path d={`M180 ${y - 10}l28 10-28 10-28-10z`} className="fill-raise stroke-acc" /></>}
          {i === 2 && <><path d={`M180 ${y - 26}l74 26-14 5-74-26z`} className="fill-acc/50" /><path d={`M150 ${y - 12}l52 18-22 8-52-18z`} className="fill-bg stroke-acc" /></>}
        </motion.g>
      );
    })}
  </>
);

// Proyek baru tanpa ilustrasi tetap tampil, hanya tanpa gambar.
const gambar: Record<string, (g: Gerak) => ReactNode> = { P4: DiagramER, P5: Kasir, P6: Jadwal, P7: Api, P8: Lapisan };

export function ProjectArt({ id }: { id: string }) {
  const [main, setMain] = useState(0);
  const Gambar = gambar[id];
  if (!Gambar) return null;
  const putar = () => setMain((n) => n + 1);
  return (
    <motion.svg viewBox="0 0 360 210" aria-hidden onViewportEnter={putar} viewport={{ once: true, amount: 0.6 }} onPointerEnter={(e) => e.pointerType === "mouse" && putar()} onTap={putar}
      className="block h-auto w-full rounded-xl border border-rule bg-bg">
      <Gambar key={main} main={main} />
    </motion.svg>
  );
}
