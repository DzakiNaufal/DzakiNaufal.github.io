import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useBahasa } from "../bahasa";
import type { Teks } from "../data/portfolio";
import * as THREE from "three";

/* Tiga lapisan sebuah aplikasi, dari bawah: basis data, API, tampilan. */
const LAPISAN: Teks[] = [{ id: "Basis data", en: "Database" }, { id: "API", en: "API" }, { id: "Tampilan", en: "Interface" }];
const SISI = 2.8;
const JARAK = 1.55;
const GESER = -0.55;
const TIANG: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

type Warna = Record<"card" | "rule" | "line" | "ink" | "muted" | "acc", string>;
const bacaWarna = (): Warna => {
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(`--${n}`).trim();
  return { card: v("card"), rule: v("rule"), line: v("line"), ink: v("ink"), muted: v("muted"), acc: v("acc") };
};

function useWarna() {
  const [w, setW] = useState(bacaWarna);
  useEffect(() => {
    const mo = new MutationObserver(() => setW(bacaWarna()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  return w;
}

type BalokProps = { p: [number, number, number]; s: [number, number, number]; c: string; garis?: string; opasitas?: number };
function Balok({ p, s, c, garis, opasitas = 1 }: BalokProps) {
  const [x, y, z] = s;
  const tepi = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(x, y, z)), [x, y, z]);
  useEffect(() => () => tepi.dispose(), [tepi]);
  return (
    <group position={p}>
      <mesh>
        <boxGeometry args={s} />
        <meshStandardMaterial color={c} roughness={0.6} metalness={0.15} transparent={opasitas < 1} opacity={opasitas} depthWrite={opasitas === 1} />
      </mesh>
      {garis && <lineSegments geometry={tepi}><lineBasicMaterial color={garis} /></lineSegments>}
    </group>
  );
}

/** Sel data: balok kecil yang naik turun seperti baris yang sedang dibaca. */
function Data({ w, diam }: { w: Warna; diam: boolean }) {
  const N = 7;
  const ref = useRef<THREE.InstancedMesh>(null);
  const o = useMemo(() => new THREE.Object3D(), []);
  const gambar = (t: number) => {
    const m = ref.current;
    if (!m) return;
    for (let i = 0; i < N * N; i++) {
      const x = (i % N) - 3, z = Math.floor(i / N) - 3;
      const h = 0.12 + 0.2 * (1 + Math.sin(x * 0.9 + t * 1.1) * Math.cos(z * 0.8 + t * 0.7));
      o.position.set(x * 0.36, 0.05 + h / 2, z * 0.36);
      o.scale.set(0.24, h, 0.24);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    const biasa = new THREE.Color(w.line), sorot = new THREE.Color(w.acc);
    for (let i = 0; i < N * N; i++) ref.current!.setColorAt(i, i % 11 === 3 ? sorot : biasa);
    ref.current!.instanceColor!.needsUpdate = true;
    gambar(0);
  }, [w]);
  useFrame(({ clock }) => { if (!diam) gambar(clock.elapsedTime); });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N * N]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.5} metalness={0.2} />
    </instancedMesh>
  );
}

function Api({ w }: { w: Warna }) {
  const y = 0.06;
  return (
    <>
      <Balok p={[0, 0.14, 0]} s={[0.8, 0.2, 0.8]} c={w.rule} garis={w.acc} />
      {[-0.24, 0, 0.24].map((d) => (
        <group key={d}>
          <Balok p={[0.85, y, d]} s={[0.9, 0.02, 0.035]} c={w.muted} /><Balok p={[-0.85, y, d]} s={[0.9, 0.02, 0.035]} c={w.muted} />
          <Balok p={[d, y, 0.85]} s={[0.035, 0.02, 0.9]} c={w.muted} /><Balok p={[d, y, -0.85]} s={[0.035, 0.02, 0.9]} c={w.muted} />
        </group>
      ))}
    </>
  );
}

function Tampilan({ w }: { w: Warna }) {
  const y = 0.08;
  return (
    <>
      <Balok p={[0, y, -1.12]} s={[2.4, 0.05, 0.26]} c={w.line} />
      <Balok p={[-0.86, y, 0.2]} s={[0.68, 0.05, 2.06]} c={w.rule} garis={w.line} />
      <Balok p={[0.42, y, -0.4]} s={[1.56, 0.05, 0.86]} c={w.rule} garis={w.line} />
      <Balok p={[0, y + 0.05, -0.52]} s={[0.5, 0.04, 0.12]} c={w.ink} />
      <Balok p={[-0.02, y + 0.05, -0.22]} s={[0.46, 0.06, 0.2]} c={w.acc} />
      <Balok p={[0, y, 0.72]} s={[0.7, 0.05, 1]} c={w.rule} garis={w.line} />
      <Balok p={[0.84, y, 0.72]} s={[0.7, 0.05, 1]} c={w.rule} garis={w.line} />
    </>
  );
}

function Tumpukan({ label, putar, diam }: { label: RefObject<(HTMLSpanElement | null)[]>; putar: RefObject<number>; diam: boolean }) {
  const w = useWarna();
  const { size, camera, invalidate } = useThree();
  const semua = useRef<THREE.Group>(null);
  const lapis = useRef<(THREE.Group | null)[]>([]);
  const paket = useRef<(THREE.Mesh | null)[]>([]);
  const v = useMemo(() => new THREE.Vector3(), []);
  const jalan = useRef(0); // waktu tampil, tidak ikut mengulang saat adegan dijeda

  useEffect(() => invalidate(), [w, size, invalidate]);

  useFrame(({ pointer }, dt) => {
    jalan.current += Math.min(dt, 0.05);
    const t = jalan.current;
    const g = semua.current!;
    const arah = Math.PI / 4 + putar.current + (diam ? 0 : Math.sin(t * 0.3) * 0.3 + pointer.x * 0.18);
    g.rotation.y = diam ? arah : THREE.MathUtils.damp(g.rotation.y, arah, 5, Math.min(dt, 0.05));

    lapis.current.forEach((l, i) => {
      if (!l) return;
      // Saat dibuka, lapisan turun ke tempatnya satu per satu dari bawah.
      const k = diam ? 1 : THREE.MathUtils.clamp((t - i * 0.18) / 0.9, 0, 1);
      const masuk = 1 - (1 - k) ** 4;
      l.position.y = (i - 1) * JARAK + (1 - masuk) * (1.1 + i * 0.5) + (diam ? 0 : Math.sin(t * 0.9 + i * 0.8) * 0.035);
      const el = label.current[i];
      if (el) {
        v.set(GESER + 2.1, l.position.y, 0).project(camera);
        el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px,${((1 - v.y) / 2) * size.height}px) translateY(-50%)`;
        el.style.opacity = String(masuk);
      }
    });
    paket.current.forEach((p, i) => {
      if (p) p.position.y = -JARAK + ((diam ? 0.3 : t * 0.22) + i * 0.29) % 1 * 2 * JARAK;
    });
  });

  return (
    <group position={[GESER, 0, 0]}>
      <group ref={semua} rotation={[0, Math.PI / 4, 0]}>
        {LAPISAN.map((n, i) => (
          <group key={n.id} ref={(e) => { lapis.current[i] = e; }}>
            <Balok p={[0, 0, 0]} s={[SISI, 0.09, SISI]} c={w.card} garis={i === 0 ? w.muted : w.line} opasitas={i === 0 ? 1 : i === 1 ? 0.5 : 0.82} />
            {i === 0 && <Data w={w} diam={diam} />}
            {i === 1 && <Api w={w} />}
            {i === 2 && <Tampilan w={w} />}
          </group>
        ))}
        {TIANG.map(([x, z], i) => (
          <group key={i} position={[x * 1.32, 0, z * 1.32]}>
            <mesh><boxGeometry args={[0.012, JARAK * 2, 0.012]} /><meshBasicMaterial color={w.line} /></mesh>
            <mesh ref={(e) => { paket.current[i] = e; }}><sphereGeometry args={[0.06, 20, 20]} /><meshBasicMaterial color={w.acc} /></mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function Scene() {
  const { t } = useBahasa();
  const diam = useReducedMotion() ?? false;
  const wadah = useRef<HTMLDivElement>(null);
  const label = useRef<(HTMLSpanElement | null)[]>([]);
  const putar = useRef(0);
  const tarik = useRef<number | null>(null);
  const [tampak, setTampak] = useState(true);

  // Berhenti menggambar saat tidak terlihat, supaya hemat baterai.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setTampak(e.isIntersecting));
    io.observe(wadah.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wadah} className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing" aria-hidden
      onPointerDown={(e) => { tarik.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => {
        if (tarik.current === null) return;
        putar.current += (e.clientX - tarik.current) * 0.008;
        tarik.current = e.clientX;
      }}
      onPointerUp={() => { tarik.current = null; }} onPointerCancel={() => { tarik.current = null; }}>
      <Canvas dpr={[1, 1.75]} frameloop={!tampak ? "never" : diam ? "demand" : "always"} gl={{ alpha: true, antialias: true }}
        camera={{ fov: 24, position: [0, 6.2, 11.2] }} onCreated={({ camera }) => camera.lookAt(0, 0.05, 0)}>
        <hemisphereLight args={["#ffffff", "#3a4256", 1.5]} />
        <directionalLight position={[-4, 7, 5]} intensity={2.4} />
        <directionalLight position={[6, 2, -3]} intensity={1.4} color="#7aa2ff" />
        <Tumpukan label={label} putar={putar} diam={diam} />
      </Canvas>
      {LAPISAN.map((n, i) => (
        <span key={n.id} ref={(e) => { label.current[i] = e; }} className="pointer-events-none absolute top-0 left-0 flex items-center gap-2 text-[13px] before:h-px before:w-3.5 before:bg-line whitespace-nowrap text-muted opacity-0">{t(n)}</span>
      ))}
    </div>
  );
}
