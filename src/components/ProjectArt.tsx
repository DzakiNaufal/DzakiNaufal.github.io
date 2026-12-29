import type { ReactNode } from "react";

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
const Relasi = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 20} ${y}L${x} ${y - 15}L${x + 20} ${y}L${x} ${y + 15}Z`} className="fill-raise stroke-acc" />
);
const Atribut = ({ x, y }: { x: number; y: number }) => (
  <><ellipse cx={x} cy={y} rx={30} ry={16} className={kotak} /><g textDecoration="underline"><T x={x} y={y}>id</T></g></>
);
const Slot = ({ x, y, w, c = kotak }: { x: number; y: number; w: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={28} rx={6} className={c} />
);

const DiagramER = () => (
  <>
    <path d="M104 50H200M255 70V140M66 70V104M134 160H176" className="fill-none stroke-line" />
    <Relasi x={152} y={50} /><Relasi x={255} y={105} />
    <Entitas x={28} y={30} w={76}>User</Entitas>
    <Entitas x={200} y={30} w={110}>Transaction</Entitas>
    <Entitas x={176} y={140} w={150}>TransactionItems</Entitas>
    <Atribut x={66} y={112} /><Atribut x={104} y={160} />
  </>
);

const Kasir = () => (
  <>
    <rect x={34} y={32} width={206} height={146} rx={12} className={kotak} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 48 + (i % 3) * 60, y = 46 + (i > 2 ? 62 : 0);
      return (
        <g key={i}>
          <rect x={x} y={y} width={52} height={54} rx={7} className={i === 1 ? sorot : "fill-bg stroke-rule"} />
          <rect x={x + 8} y={y + 40} width={26} height={5} rx={2} className={i === 1 ? "fill-acc" : "fill-line"} />
        </g>
      );
    })}
    <path d="M218 54h108v128l-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8z" className="fill-card stroke-line" />
    {[44, 34, 50].map((w, i) => (
      <g key={w} className="fill-line">
        <rect x={232} y={74 + i * 17} width={w} height={6} rx={2} /><rect x={292} y={74 + i * 17} width={20} height={6} rx={2} />
      </g>
    ))}
    <path d="M232 129h80" strokeDasharray="3 4" className="stroke-line" />
    <T x={248} y={148}>Total</T>
    <rect x={282} y={143} width={30} height={10} rx={3} className="fill-acc" />
  </>
);

const Jadwal = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${96 + i * 60} 28V184`} className="stroke-rule" />)}
    {["Ruang A", "Ruang B", "Ruang C"].map((r, i) => <T key={r} x={54} y={58 + i * 50} c="fill-muted">{r}</T>)}
    <Slot x={96} y={44} w={110} /><Slot x={240} y={44} w={84} />
    <Slot x={126} y={100} w={104} /><rect x={194} y={86} width={114} height={28} rx={6} className="fill-bg" />
    <Slot x={194} y={86} w={114} c={sorot} /><T x={251} y={100} c="fill-acc">Bentrok</T>
    <Slot x={96} y={144} w={64} /><Slot x={186} y={144} w={130} /><T x={251} y={158}>Disetujui</T>
  </>
);

const Api = () => (
  <>
    {[["POST", "/catatan", "201"], ["GET", "/catatan?cari=", "200"], ["PUT", "/catatan/{id}", "200"]].map(([m, p, s], i) => (
      <g key={m}>
        <rect x={28} y={27 + i * 58} width={304} height={40} rx={8} className={kotak} />
        <M x={42} y={47 + i * 58} c="fill-acc">{m}</M><M x={92} y={47 + i * 58}>{p}</M><M x={294} y={47 + i * 58} c="fill-muted">{s}</M>
      </g>
    ))}
  </>
);

// Proyek baru tanpa ilustrasi tetap tampil, hanya tanpa gambar.
const gambar: Record<string, () => ReactNode> = { P1: DiagramER, P2: Kasir, P3: Jadwal, P4: Api };

export function ProjectArt({ id }: { id: string }) {
  const Gambar = gambar[id];
  if (!Gambar) return null;
  return (
    <svg viewBox="0 0 360 210" aria-hidden className="block h-auto w-full border-b border-rule bg-bg"><Gambar /></svg>
  );
}
