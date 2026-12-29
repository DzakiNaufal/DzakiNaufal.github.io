import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { simpul, type Bahasa, type NodeKey } from "../data/portfolio";

/* Diagram ER notasi Chen sebagai benda: persegi = entitas, belah ketupat = relasi, elips = atribut.
   Tiap bagian diikat pegas ke tempatnya dan ke bagian yang tersambung dengannya. */
type Bentuk = "entitas" | "relasi" | "atribut";
type Titik = [number, number];
const BAGIAN: Record<NodeKey, { bentuk: Bentuk; w: number; h: number; lebar: Titik; tinggi: Titik }> = {
  dz: { bentuk: "entitas", w: 2.3, h: 1.05, lebar: [-3.3, 0.1], tinggi: [-0.45, 2.15] },
  rel: { bentuk: "relasi", w: 2.75, h: 1.6, lebar: [0, 0], tinggi: [0, 0] },
  pr: { bentuk: "entitas", w: 2.3, h: 1.05, lebar: [3.3, -0.1], tinggi: [0.45, -2.15] },
  trpl: { bentuk: "atribut", w: 1.75, h: 0.82, lebar: [-5.35, 1.55], tinggi: [-1.35, 3.75] },
  db: { bentuk: "atribut", w: 1.95, h: 0.82, lebar: [-5.5, -1.3], tinggi: [1.25, 3.55] },
  web: { bentuk: "atribut", w: 1.2, h: 0.82, lebar: [-2.55, -1.95], tinggi: [1.75, 1.35] },
  judul: { bentuk: "atribut", w: 1.35, h: 0.82, lebar: [2.65, 1.95], tinggi: [-1.7, -1.35] },
  tahun: { bentuk: "atribut", w: 1.4, h: 0.82, lebar: [5.45, 1.3], tinggi: [-1.25, -3.6] },
  stack: { bentuk: "atribut", w: 1.4, h: 0.82, lebar: [5, -1.75], tinggi: [1.4, -3.75] },
};
const KUNCI = Object.keys(BAGIAN) as NodeKey[];
const SAMBUNG: [NodeKey, NodeKey, string?][] = [
  ["dz", "rel", "1"], ["rel", "pr", "N"],
  ["dz", "trpl"], ["dz", "db"], ["dz", "web"],
  ["pr", "judul"], ["pr", "tahun"], ["pr", "stack"],
];
const TEBAL: Record<Bentuk, number> = { entitas: 0.5, relasi: 0.38, atribut: 0.28 };

type Warna = Record<"entitas" | "on-entitas" | "acc" | "on-acc" | "atribut" | "on-atribut" | "batang" | "ink", string>;
const bacaWarna = () => {
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(`--${n}`).trim();
  return Object.fromEntries(["entitas", "on-entitas", "acc", "on-acc", "atribut", "on-atribut", "batang", "ink"].map((n) => [n, v(n)])) as Warna;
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

function buatBentuk(b: Bentuk, w: number, h: number) {
  const t = TEBAL[b];
  if (b === "entitas") return new RoundedBoxGeometry(w, h, t, 5, 0.05);
  const s = new THREE.Shape();
  if (b === "relasi") s.moveTo(-w / 2, 0).lineTo(0, -h / 2).lineTo(w / 2, 0).lineTo(0, h / 2).closePath();
  else s.absellipse(0, 0, w / 2, h / 2, 0, Math.PI * 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: t - 0.08, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 4, curveSegments: 48 });
  g.translate(0, 0, -(t - 0.08) / 2);
  return g;
}

/** Tulisan digambar ke tekstur supaya memakai font halaman. */
function Tulisan({ teks, warna, tinggi, z = 0 }: { teks: string; warna: string; tinggi: number; z?: number }) {
  const [tex, setTex] = useState<{ t: THREE.CanvasTexture; rasio: number } | null>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let hidup = true;
    let t: THREE.CanvasTexture | undefined;
    const font = '600 96px "Familjen Grotesk", system-ui, sans-serif';
    document.fonts.load(font).catch(() => {}).then(() => {
      if (!hidup) return;
      const c = document.createElement("canvas"), x = c.getContext("2d")!;
      x.font = font;
      c.width = Math.ceil(x.measureText(teks).width) + 24;
      c.height = 136;
      x.font = font; x.fillStyle = warna; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(teks, c.width / 2, 70);
      t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      setTex({ t, rasio: c.width / c.height });
      invalidate();
    });
    return () => { hidup = false; t?.dispose(); };
  }, [teks, warna, invalidate]);
  if (!tex) return null;
  const h = tinggi * (136 / 96);
  return (
    <mesh position={[0, 0, z]} raycast={() => null}>
      <planeGeometry args={[h * tex.rasio, h]} />
      <meshBasicMaterial map={tex.t} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

function Benda({ k, w, bahasa, induk, onAmbil }: { k: NodeKey; w: Warna; bahasa: Bahasa; induk: (g: THREE.Group | null) => void; onAmbil: (k: NodeKey, e: ThreeEvent<PointerEvent>) => void }) {
  const b = BAGIAN[k];
  const geo = useMemo(() => buatBentuk(b.bentuk, b.w, b.h), [b]);
  useEffect(() => () => geo.dispose(), [geo]);
  const [isi, tinta] = b.bentuk === "entitas" ? [w.entitas, w["on-entitas"]] : b.bentuk === "relasi" ? [w.acc, w["on-acc"]] : [w.atribut, w["on-atribut"]];
  return (
    <group ref={induk}>
      <mesh geometry={geo} castShadow receiveShadow onPointerDown={(e) => { e.stopPropagation(); onAmbil(k, e); }}
        onPointerOver={() => { document.body.style.cursor = "grab"; }} onPointerOut={() => { document.body.style.cursor = ""; }}>
        <meshStandardMaterial color={isi} roughness={0.62} />
      </mesh>
      <Tulisan teks={simpul[k].teks[bahasa]} warna={tinta} tinggi={b.bentuk === "entitas" ? 0.46 : b.bentuk === "relasi" ? 0.32 : 0.3} z={TEBAL[b.bentuk] / 2 + 0.012} />
    </group>
  );
}

type Tarik = { k: NodeKey; dx: number; dy: number; x0: number; y0: number; geser: boolean } | null;
type Fisik = Record<NodeKey, { x: number; y: number; z: number; vx: number; vy: number; vz: number }>;

function Rakitan({ pilih, onPilih, bahasa, diam, tarik }: { pilih: NodeKey | null; onPilih: (k: NodeKey) => void; bahasa: Bahasa; diam: boolean; tarik: RefObject<Tarik> }) {
  const w = useWarna();
  const { size, camera, gl, invalidate } = useThree();
  const tegak = size.width / size.height < 1.1;
  const rumah = (k: NodeKey) => (tegak ? BAGIAN[k].tinggi : BAGIAN[k].lebar);
  const akar = useRef<THREE.Group>(null);
  const benda = useRef<Partial<Record<NodeKey, THREE.Group | null>>>({});
  const batang = useRef<(THREE.Mesh | null)[]>([]);
  const kardinal = useRef<(THREE.Group | null)[]>([]);
  const alat = useMemo(() => ({ ray: new THREE.Raycaster(), bid: new THREE.Plane(), v: new THREE.Vector3(), n: new THREE.Vector3(), m: new THREE.Vector2(), atas: new THREE.Vector3(0, 1, 0) }), []);
  const f = useRef<Fisik>(null);
  // Saat dibuka, bagian-bagian datang dari luar lalu pegasnya menarik jadi diagram.
  f.current ??= Object.fromEntries(KUNCI.map((k, i) => {
    const [x, y] = rumah(k), jauh = diam ? 1 : 1.55;
    return [k, { x: x * jauh, y: y * jauh, z: diam ? 0 : 1.4 + (i % 3) * 0.7, vx: 0, vy: 0, vz: 0 }];
  })) as Fisik;

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const [lx, ly] = tegak ? [2.55, 4.45] : [6.75, 2.75];
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    cam.position.set(0, 0, Math.max(ly / t, lx / (t * (size.width / size.height))) + 0.6);
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size, tegak, invalidate]);
  useEffect(() => invalidate(), [w, pilih, invalidate]);

  const keBidang = (cx: number, cy: number) => {
    const r = gl.domElement.getBoundingClientRect(), a = alat;
    a.m.set(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2);
    a.ray.setFromCamera(a.m, camera);
    a.n.set(0, 0, 1).applyQuaternion(akar.current!.quaternion);
    a.bid.setFromNormalAndCoplanarPoint(a.n, akar.current!.position);
    return a.ray.ray.intersectPlane(a.bid, a.v) ? akar.current!.worldToLocal(a.v) : null;
  };
  const ambil = (k: NodeKey, e: ThreeEvent<PointerEvent>) => {
    const p = keBidang(e.clientX, e.clientY), s = f.current![k];
    tarik.current = { k, dx: p ? s.x - p.x : 0, dy: p ? s.y - p.y : 0, x0: e.clientX, y0: e.clientY, geser: false };
  };
  useEffect(() => {
    const gerak = (e: PointerEvent) => {
      const t = tarik.current;
      if (!t) return;
      if (Math.hypot(e.clientX - t.x0, e.clientY - t.y0) > 6) t.geser = true;
      const p = t.geser && keBidang(e.clientX, e.clientY);
      if (!p) return;
      const s = f.current![t.k];
      s.x = p.x + t.dx; s.y = p.y + t.dy; s.vx = s.vy = 0;
      invalidate();
    };
    const lepas = (e: PointerEvent) => {
      const t = tarik.current;
      tarik.current = null;
      if (t && e.type === "pointerup") onPilih(t.k);
      invalidate();
    };
    addEventListener("pointermove", gerak);
    addEventListener("pointerup", lepas);
    addEventListener("pointercancel", lepas);
    return () => {
      removeEventListener("pointermove", gerak);
      removeEventListener("pointerup", lepas);
      removeEventListener("pointercancel", lepas);
    };
  });

  useFrame(({ pointer, clock }, waktu) => {
    const s = f.current!, t = tarik.current;
    const langkah = 4, dt = Math.min(waktu, 1 / 30) / langkah;
    for (let n = 0; n < langkah; n++) {
      const gaya = Object.fromEntries(KUNCI.map((k) => {
        const [x, y] = rumah(k), z = k === pilih ? 0.55 : 0;
        return [k, [(x - s[k].x) * 34, (y - s[k].y) * 34, (z - s[k].z) * 60]];
      })) as Record<NodeKey, [number, number, number]>;
      for (const [a, b] of SAMBUNG) {
        const A = rumah(a), B = rumah(b);
        const ex = s[b].x - s[a].x - (B[0] - A[0]), ey = s[b].y - s[a].y - (B[1] - A[1]);
        gaya[a][0] += ex * 26; gaya[a][1] += ey * 26;
        gaya[b][0] -= ex * 26; gaya[b][1] -= ey * 26;
      }
      for (const k of KUNCI) {
        const o = s[k], g = gaya[k];
        if (!(t?.geser && t.k === k)) {
          o.vx = (o.vx + g[0] * dt) * Math.exp(-6 * dt); o.vy = (o.vy + g[1] * dt) * Math.exp(-6 * dt);
          o.x += o.vx * dt; o.y += o.vy * dt;
        }
        o.vz = (o.vz + g[2] * dt) * Math.exp(-10 * dt); o.z += o.vz * dt;
        if (diam && !t) { [o.x, o.y] = rumah(k); o.z = k === pilih ? 0.55 : 0; o.vx = o.vy = o.vz = 0; }
      }
    }
    for (const k of KUNCI) {
      const o = s[k];
      benda.current[k]?.position.set(o.x, o.y, o.z);
      benda.current[k]?.rotation.set(THREE.MathUtils.clamp(-o.vy * 0.05, -0.5, 0.5), THREE.MathUtils.clamp(o.vx * 0.05, -0.5, 0.5), 0);
    }
    SAMBUNG.forEach(([a, b], i) => {
      const m = batang.current[i], A = s[a], B = s[b];
      if (!m) return;
      // Batang tetap di belakang supaya tidak menembus bagian yang sedang maju.
      const za = A.z * 0.3, zb = B.z * 0.3;
      alat.v.set(B.x - A.x, B.y - A.y, zb - za);
      const p = alat.v.length();
      m.position.set((A.x + B.x) / 2, (A.y + B.y) / 2, (za + zb) / 2);
      m.scale.set(1, p, 1);
      m.quaternion.setFromUnitVectors(alat.atas, alat.v.divideScalar(p || 1));
      const kd = kardinal.current[i];
      if (kd) {
        // Angka 1 dan N duduk di sisi entitas, sedikit di luar batang.
        const d = tegak ? (i === 0 ? 0.46 : 0.54) : i === 0 ? 0.47 : 0.53;
        kd.position.set(A.x + (B.x - A.x) * d - alat.v.y * 0.34, A.y + (B.y - A.y) * d + Math.abs(alat.v.x) * 0.34, 0.2);
      }
    });
    const g = akar.current!;
    const ry = diam ? -0.2 : -0.2 + pointer.x * 0.16 + Math.sin(clock.elapsedTime * 0.4) * 0.05;
    const rx = diam ? 0.16 : 0.16 - pointer.y * 0.1;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ry, 4, Math.min(waktu, 0.05));
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, rx, 4, Math.min(waktu, 0.05));
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#8d95a3", 1.9]} />
      <directionalLight castShadow position={[-5, 8, 11]} intensity={2.3} shadow-mapSize={[2048, 2048]} shadow-radius={7} shadow-bias={-0.0005} shadow-normalBias={0.03}
        shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-camera-far={34} />
      <group ref={akar} rotation={[0.16, -0.2, 0]}>
        <mesh position={[0, 0, -0.95]} receiveShadow raycast={() => null}><planeGeometry args={[60, 40]} /><shadowMaterial opacity={0.34} /></mesh>
        {SAMBUNG.map(([a, b, n], i) => (
          <group key={a + b}>
            <mesh ref={(e) => { batang.current[i] = e; }} castShadow raycast={() => null}>
              <cylinderGeometry args={[0.042, 0.042, 1, 14]} />
              <meshStandardMaterial color={w.batang} roughness={0.4} />
            </mesh>
            {n && <group ref={(e) => { kardinal.current[i] = e; }}><Tulisan teks={n} warna={w.ink} tinggi={0.36} /></group>}
          </group>
        ))}
        {KUNCI.map((k) => <Benda key={k} k={k} w={w} bahasa={bahasa} induk={(g) => { benda.current[k] = g; }} onAmbil={ambil} />)}
      </group>
    </>
  );
}

export default function Diagram({ pilih, onPilih, bahasa }: { pilih: NodeKey | null; onPilih: (k: NodeKey) => void; bahasa: Bahasa }) {
  const diam = useReducedMotion() ?? false;
  const wadah = useRef<HTMLDivElement>(null);
  const tarik = useRef<Tarik>(null);
  const [tampak, setTampak] = useState(true);

  useEffect(() => {
    const el = wadah.current!;
    // Berhenti menggambar saat tidak terlihat, supaya hemat baterai.
    const io = new IntersectionObserver(([e]) => setTampak(e.isIntersecting));
    io.observe(el);
    // Halaman tetap bisa digulir di atas diagram, kecuali saat jari menyentuh salah satu bagian.
    const tahan = (e: TouchEvent) => { if (tarik.current) e.preventDefault(); };
    el.addEventListener("touchstart", tahan, { passive: false });
    el.addEventListener("touchmove", tahan, { passive: false });
    return () => {
      io.disconnect();
      el.removeEventListener("touchstart", tahan);
      el.removeEventListener("touchmove", tahan);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div ref={wadah} aria-hidden className="absolute inset-0 select-none">
      <Canvas shadows="soft" flat dpr={[1, 2]} frameloop={!tampak ? "never" : diam ? "demand" : "always"} camera={{ fov: 26, position: [0, 0, 20] }}
        gl={{ alpha: true, antialias: true }} style={{ touchAction: "pan-y" }}>
        <Rakitan pilih={pilih} onPilih={onPilih} bahasa={bahasa} diam={diam} tarik={tarik} />
      </Canvas>
    </div>
  );
}
