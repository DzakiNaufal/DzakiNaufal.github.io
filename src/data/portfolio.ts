// Semua isi portofolio ada di berkas ini. Ubah di sini, tampilan mengikuti.
export type Bahasa = "id" | "en";
export type Teks = Record<Bahasa, string>;
export type Bidang = "ai" | "web" | "db";
export type NodeKey = "dz" | "pr" | "rel" | "trpl" | "db" | "web" | "ai" | "iot" | "judul" | "tahun" | "stack";

export const profil = {
  nama: "Dzakk",
  ringkas: {
    id: "Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak. Saya membuat aplikasi web dan mengulik AI, dari fine-tuning sampai model lokal.",
    en: "Software engineering student. I build web apps and tinker with AI, from fine-tuning to local models.",
  } as Teks,
  // Baris pertama tampil besar. Tautan ke kartu proyek ditulis [nama](#id).
  tentang: [
    {
      id: "Saya mahasiswa IT yang suka ngulik banyak hal, apalagi AI, mobile, dan IoT.",
      en: "I’m an IT student who likes to tinker with all sorts of things, above all AI, mobile and IoT.",
    },
    {
      id: "Proyek saya biasanya berangkat dari hal yang dekat. Untuk teman-teman kampus, saya dan tim membuat [Recca](#P2), marketplace tempat mereka bisa berjualan dan saling menawar. Untuk diri sendiri, saya membuat [VeloKas](#P3), pencatat keuangan yang berjalan di laptop saya. Dan untuk cerita rakyat Minangkabau, ada [KabaAI](#P1), AI yang menuturkannya kembali dalam bahasa Minang.",
      en: "My projects usually start close to home. For people on my campus, my team and I built [Recca](#P2), a marketplace where they can sell and haggle. For myself I built [VeloKas](#P3), a finance tracker that runs on my own laptop. And for the stories of Minangkabau there’s [KabaAI](#P1), an AI that retells them in Minang.",
    },
    {
      id: "KabaAI dibuat di Tekinfo Hackathon 2026. Di sana saya melakukan fine-tuning model dengan 440 contoh dalam empat dialek. Di laptop, saya menjalankan model lokal lewat Ollama, supaya data pribadi bisa tetap di tempatnya. IoT saya masih di tahap awal: ESP dan Arduino, lebih sering di simulator daripada di meja.",
      en: "KabaAI was made at Tekinfo Hackathon 2026, where I fine-tuned a model on 440 examples in four dialects. On my laptop I run local models with Ollama, so personal data can stay where it is. My IoT is still in its early days: ESP and Arduino, more often in a simulator than on my desk.",
    },
    {
      id: "Sekarang saya semester 5 di Politeknik Negeri Padang. Kalau kamu punya ide di bidang AI, web, atau data, mari [ngobrol](#kontak).",
      en: "I’m in my fifth semester at Politeknik Negeri Padang. If you have an idea in AI, web or data, [let’s talk](#kontak).",
    },
  ] as Teks[],
  fakta: [
    [{ id: "Nama", en: "Name" }, { id: "Dzaki Naufal Putra", en: "Dzaki Naufal Putra" }],
    [{ id: "Kampus", en: "Campus" }, { id: "Politeknik Negeri Padang", en: "Politeknik Negeri Padang, Indonesia" }],
    [{ id: "Studi", en: "Studying" }, { id: "D4 Teknologi Rekayasa Perangkat Lunak, semester 5", en: "Software Engineering Technology, 5th semester" }],
    [{ id: "Minat", en: "Interests" }, { id: "AI, aplikasi mobile, IoT, pengembangan web, perancangan basis data", en: "AI, mobile apps, IoT, web development, database design" }],
    [{ id: "Terbuka untuk", en: "Open to" }, { id: "Kolaborasi di bidang AI, web, dan data", en: "Collaborating on AI, web and data" }],
    [{ id: "Bahasa", en: "Languages" }, { id: "Indonesia", en: "Indonesian" }],
  ] as [Teks, Teks][],
};

export const menu: [id: string, teks: Teks][] = [
  ["proyek", { id: "Proyek", en: "Projects" }],
  ["tentang", { id: "Tentang", en: "About" }],
  ["keahlian", { id: "Keahlian", en: "Skills" }],
  ["cara-kerja", { id: "Cara kerja", en: "Process" }],
  ["kontak", { id: "Kontak", en: "Contact" }],
];

// `peran`: hanya untuk karya utama. `kode` memunculkan tautan GitHub.
// Kolom `tahun` muncul di skema setelah semua proyek punya tahun.
export type Proyek = { id: string; bidang: Bidang[]; judul: Teks; deskripsi: Teks; stack: Teks; peran?: Teks; kode?: string; tahun?: number };
export const proyek: Proyek[] = [
  {
    id: "P1", bidang: ["ai"], tahun: 2026,
    judul: { id: "KabaAI", en: "KabaAI" },
    deskripsi: {
      id: "Mengubah cerita rakyat Minangkabau menjadi video animasi dengan narasi berbahasa Minang. Saya menyusun 440 contoh latih dalam empat dialek, melakukan fine-tuning Qwen2.5-VL 7B dengan QLoRA, lalu membuat backend yang merangkai gambar, suara, dan videonya.",
      en: "Turns Minangkabau folk tales into animated videos narrated in Minang. I put together 440 training examples in four dialects, fine-tuned Qwen2.5-VL 7B with QLoRA, and built the backend that assembles the pictures, voices and video.",
    },
    peran: { id: "Tekinfo Hackathon 2026, kerja tim. Bagian saya: dataset, fine-tuning, dan backend.", en: "Tekinfo Hackathon 2026, team project. My part: dataset, fine-tuning and backend." },
    stack: { id: "Python, Unsloth, Qwen2.5-VL, FLUX, FastAPI", en: "Python, Unsloth, Qwen2.5-VL, FLUX, FastAPI" },
    kode: "https://github.com/Ferdi-89/aibakabastory",
  },
  {
    id: "P2", bidang: ["web", "db"], tahun: 2026,
    judul: { id: "Recca", en: "Recca" },
    deskripsi: {
      id: "Marketplace untuk mahasiswa Politeknik Negeri Padang: barang baru, preloved, makanan, dan produk usaha mahasiswa. Pembeli dan penjual bisa chat dan menawar harga langsung di aplikasi.",
      en: "A marketplace for students at Politeknik Negeri Padang: new goods, preloved items, food and student-made products. Buyers and sellers can chat and haggle in the app.",
    },
    peran: { id: "Tim tiga orang. Saya manajer proyek dan pengembang backend.", en: "A team of three. I’m the project manager and backend developer." },
    stack: { id: "Next.js, TypeScript, MySQL", en: "Next.js, TypeScript, MySQL" },
  },
  {
    id: "P3", bidang: ["ai", "web", "db"], tahun: 2026,
    judul: { id: "VeloKas", en: "VeloKas" },
    deskripsi: {
      id: "Pencatat keuangan pribadi yang berjalan di laptop sendiri. Transaksi dicatat dari web, atau lewat chat Telegram yang masih saya uji. AI-nya bisa memakai model lokal di GPU 4 GB, jadi datanya tidak perlu keluar dari laptop.",
      en: "A personal finance tracker that runs on my own laptop. Transactions go in from the web, or through a Telegram chat I’m still testing. Its AI can use a local model on a 4 GB GPU, so the data never has to leave the laptop. The interface is in Indonesian.",
    },
    peran: { id: "Proyek pribadi, saya kerjakan sendiri.", en: "A personal project, built on my own." },
    stack: { id: "Python, FastAPI, SQLite, React, Ollama", en: "Python, FastAPI, SQLite, React, Ollama" },
  },
  {
    id: "P4", bidang: ["db"],
    judul: { id: "Perancangan basis data transaksi", en: "Transaction database design" },
    deskripsi: {
      id: "Diagram ER notasi Chen untuk User, Transaction, dan TransactionItems. Relasi diberi nama dalam bahasa Indonesia dan setiap kunci primer serta kunci asing ditandai.",
      en: "An ER diagram in Chen notation for User, Transaction and TransactionItems. Every relationship is named, and every primary and foreign key is marked.",
    },
    stack: { id: "Notasi Chen, SVG", en: "Chen notation, SVG" },
  },
  {
    id: "P5", bidang: ["db", "web"],
    judul: { id: "Aplikasi kasir web", en: "Web point of sale" },
    deskripsi: {
      id: "Rancangan basis data transaksi yang diwujudkan jadi aplikasi: login pengguna, pencatatan transaksi beserta itemnya, dan riwayat penjualan.",
      en: "The transaction database design turned into an app: user login, recording transactions with their items, and sales history.",
    },
    stack: { id: "Laravel, MySQL", en: "Laravel, MySQL" },
  },
  {
    id: "P6", bidang: ["db", "web"],
    judul: { id: "Peminjaman ruang kampus", en: "Campus room booking" },
    deskripsi: { id: "Formulir pengajuan, pengecekan jadwal bentrok, dan persetujuan oleh admin.", en: "A request form, schedule conflict checks, and approval by an admin." },
    stack: { id: "PHP, MySQL", en: "PHP, MySQL" },
  },
  {
    id: "P7", bidang: ["web"],
    judul: { id: "API catatan pribadi", en: "Personal notes API" },
    deskripsi: { id: "REST API untuk membuat, mengubah, dan mencari catatan dengan autentikasi token.", en: "A REST API to create, edit and search notes, with token authentication." },
    stack: { id: "Laravel, Postman", en: "Laravel, Postman" },
  },
  {
    id: "P8", bidang: ["web"],
    judul: { id: "Portofolio ini", en: "This portfolio" },
    deskripsi: {
      id: "Situs yang sedang kamu buka: dua bahasa, mode gelap dan terang, adegan 3D yang bisa diputar, dan skema data yang query-nya mengembalikan hasil.",
      en: "The site you’re on: two languages, dark and light mode, a 3D scene you can turn, and a data schema whose queries return results.",
    },
    stack: { id: "React, TypeScript, Tailwind CSS, Three.js", en: "React, TypeScript, Tailwind CSS, Three.js" },
    kode: "https://github.com/DzakiNaufal/DzakiNaufal.github.io",
  },
];

export const keahlian: { nama: Teks; isi: Teks[] }[] = [
  { nama: { id: "Basis data", en: "Databases" }, isi: [{ id: "Diagram ER (notasi Chen)", en: "ER diagrams (Chen notation)" }, { id: "normalisasi", en: "normalization" }, { id: "MySQL", en: "MySQL" }, { id: "SQLite", en: "SQLite" }] },
  { nama: { id: "Web", en: "Web" }, isi: [{ id: "TypeScript", en: "TypeScript" }, { id: "React", en: "React" }, { id: "Next.js", en: "Next.js" }, { id: "PHP dan Laravel", en: "PHP and Laravel" }, { id: "FastAPI", en: "FastAPI" }, { id: "Flask", en: "Flask" }, { id: "REST API", en: "REST APIs" }] },
  { nama: { id: "AI", en: "AI" }, isi: [{ id: "Fine-tuning (QLoRA, Unsloth)", en: "Fine-tuning (QLoRA, Unsloth)" }, { id: "model lokal (Ollama)", en: "local models (Ollama)" }] },
  { nama: { id: "Pengolahan data", en: "Working with data" }, isi: ["Python", "NumPy", "Pandas", "Jupyter"].map((x) => ({ id: x, en: x })) },
  { nama: { id: "Alat kerja", en: "Tools" }, isi: [{ id: "Git dan GitHub", en: "Git and GitHub" }, { id: "Figma", en: "Figma" }, { id: "Postman", en: "Postman" }] },
];

export const langkah: { judul: Teks; isi: Teks }[] = [
  { judul: { id: "Tulis kebutuhannya dulu", en: "Write the need down first" }, isi: { id: "Siapa yang memakai, apa masalahnya, dan apa yang belum perlu dibuat. Recca dan VeloKas punya dokumennya sendiri.", en: "Who it’s for, what the problem is, and what can wait. Recca and VeloKas each have a document for this." } },
  { judul: { id: "Bagi jadi tahap kecil", en: "Split it into small stages" }, isi: { id: "Setiap tahap punya hasil yang bisa dicoba. Saya tinjau dulu sebelum lanjut ke tahap berikutnya.", en: "Each stage ends with something I can try. I review it before moving on to the next." } },
  { judul: { id: "Kerjakan intinya dulu", en: "Build the core first" }, isi: { id: "Data dan backend untuk aplikasi, dataset dan model untuk AI. Setelah itu baru tampilannya.", en: "Data and backend for an app, dataset and model for AI. The interface comes after that." } },
  { judul: { id: "Coba, lalu perbaiki", en: "Try it, then fix it" }, isi: { id: "VeloKas saya coba di HP sendiri. Di KabaAI, saya membetulkan fakta di delapan cerita setelah memeriksanya lagi.", en: "I try VeloKas on my own phone. In KabaAI, I corrected facts in eight stories after checking them again." } },
];

export const kontak = [
  { nama: "Email", teks: "dzakinaufal976@gmail.com", href: "mailto:dzakinaufal976@gmail.com" },
  { nama: "LinkedIn", teks: "linkedin.com/in/dzakinaufal14", href: "https://www.linkedin.com/in/dzakinaufal14" },
  { nama: "GitHub", teks: "github.com/DzakiNaufal", href: "https://github.com/DzakiNaufal" },
  { nama: "Instagram", teks: "@dzaakk1", href: "https://www.instagram.com/dzaakk1" },
];

// Skema data. `hasil` dihitung dari daftar proyek di atas, jadi ikut berubah kalau proyeknya berubah.
type Sel = string | { teks: Teks; ke?: string };
export type Info = { sql: Teks; arti: Teks; kolom: Teks[]; hasil: Sel[][] };
const lima = proyek.slice(0, 5);
const judul = (p: Proyek): Sel => ({ teks: p.judul, ke: p.id });
export const adaTahun = proyek.every((p) => p.tahun);

const sama = (x: string): Teks => ({ id: x, en: x });
/** Nama tabel, relasi, dan kolom di skema. */
export const nama = {
  proyek: { id: "Proyek", en: "Projects" }, rel: { id: "mengerjakan", en: "works on" },
  id: sama("id"), prodi: { id: "prodi", en: "major" }, db: { id: "basis_data", en: "databases" }, web: sama("web"), ai: sama("ai"), iot: sama("iot"),
  judul: { id: "judul", en: "title" }, tahun: { id: "tahun", en: "year" }, stack: sama("stack"),
  trpl: { id: "D4 TRPL", en: "Software Eng." },
} satisfies Record<string, Teks>;
const daftar = lima.map((p, i) => [String(i + 1), judul(p)]);

export const awal: Info = {
  sql: { id: "SELECT id, judul FROM proyek LIMIT 5;", en: "SELECT id, title FROM projects LIMIT 5;" },
  arti: { id: "Pilih tabel, kolom, atau relasi untuk menjalankan query lain.", en: "Pick a table, column or relationship to run another query." },
  kolom: [nama.id, nama.judul], hasil: daftar,
};
const minat = (k: "web" | "ai" | "iot", arti: Teks): Info => ({ sql: sama(`SELECT ${k} FROM dzakk;`), kolom: [nama[k]], hasil: [["true"]], arti });
export const simpul: Record<NodeKey, Info> = {
  dz: {
    sql: sama("SELECT * FROM dzakk;"), kolom: [nama.id, nama.prodi, nama.db, nama.web, nama.ai, nama.iot], hasil: [["1", { teks: nama.trpl }, "true", "true", "true", "true"]],
    arti: { id: "Tabel Dzakk: mahasiswa D4 TRPL yang fokus pada basis data dan web, serta suka ngulik AI dan IoT.", en: "The Dzakk table: a software engineering student focused on databases and the web, who likes tinkering with AI and IoT." },
  },
  pr: {
    sql: { id: "SELECT id, judul, stack FROM proyek LIMIT 5;", en: "SELECT id, title, stack FROM projects LIMIT 5;" }, kolom: [nama.id, nama.judul, nama.stack], hasil: lima.map((p, i) => [String(i + 1), judul(p), { teks: p.stack }]),
    arti: { id: "Tabel Proyek: karya yang saya kerjakan selama kuliah.", en: "The Projects table: work I’ve done during my studies." },
  },
  rel: {
    sql: { id: "SELECT dzakk.id, judul FROM dzakk JOIN proyek ON dzakk_id = dzakk.id LIMIT 5;", en: "SELECT dzakk.id, title FROM dzakk JOIN projects ON dzakk_id = dzakk.id LIMIT 5;" },
    arti: { id: "Relasi mengerjakan: satu Dzakk mengerjakan banyak Proyek (1 ke N).", en: "The relationship: one Dzakk works on many Projects (1 to N)." },
    kolom: [nama.id, nama.judul], hasil: lima.map((p) => ["1", judul(p)]),
  },
  trpl: {
    sql: { id: "SELECT prodi FROM dzakk;", en: "SELECT major FROM dzakk;" }, kolom: [nama.prodi], hasil: [[{ teks: nama.trpl }]],
    arti: { id: "D4 TRPL: program studi Teknologi Rekayasa Perangkat Lunak, jenjang D4.", en: "Software Engineering Technology, a four-year applied degree." },
  },
  db: { sql: { id: "SELECT basis_data FROM dzakk;", en: "SELECT databases FROM dzakk;" }, kolom: [nama.db], hasil: [["true"]], arti: { id: "Basis data: diagram ER, normalisasi, dan SQL.", en: "Databases: ER diagrams, normalization and SQL." } },
  web: minat("web", { id: "Web: antarmuka dan backend aplikasi web.", en: "Web: the interface and backend of web apps." }),
  ai: minat("ai", { id: "AI: mengulik model lokal dan melakukan fine-tuning.", en: "AI: working with local models and fine-tuning them." }),
  iot: minat("iot", { id: "IoT: bidang lain yang suka saya ulik.", en: "IoT: another thing I like tinkering with." }),
  judul: { sql: { id: "SELECT judul FROM proyek LIMIT 5;", en: "SELECT title FROM projects LIMIT 5;" }, kolom: [nama.judul], hasil: lima.map((p) => [judul(p)]), arti: { id: "Kolom judul: nama proyek.", en: "The title column: the project’s name." } },
  tahun: { sql: { id: "SELECT judul, tahun FROM proyek LIMIT 5;", en: "SELECT title, year FROM projects LIMIT 5;" }, kolom: [nama.judul, nama.tahun], hasil: lima.map((p) => [judul(p), String(p.tahun ?? "")]), arti: { id: "Kolom tahun: kapan proyek dikerjakan.", en: "The year column: when the project was done." } },
  stack: { sql: { id: "SELECT judul, stack FROM proyek LIMIT 5;", en: "SELECT title, stack FROM projects LIMIT 5;" }, kolom: [nama.judul, nama.stack], hasil: lima.map((p) => [judul(p), { teks: p.stack }]), arti: { id: "Kolom stack: bahasa dan alat yang dipakai di proyek itu.", en: "The stack column: the languages and tools the project uses." } },
};
