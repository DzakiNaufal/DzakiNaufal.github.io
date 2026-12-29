// Semua isi portofolio ada di berkas ini. Ubah di sini, tampilan mengikuti.
export type Bahasa = "id" | "en";
export type Teks = Record<Bahasa, string>;
export type Bidang = "ai" | "web" | "db";
export type NodeKey = "dz" | "pr" | "rel" | "trpl" | "db" | "web" | "ai" | "iot" | "judul" | "tahun" | "stack";

export const profil = {
  nama: "Dzakk",
  ringkas: {
    id: "Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak. Saya mulai dari rancangan datanya, lalu membangun aplikasinya.",
    en: "Software engineering student. I start with the data design, then build the app.",
  } as Teks,
  tentang: [
    {
      id: "Saya mahasiswa IT yang suka ngulik banyak hal, apalagi AI dan IoT.",
      en: "I’m an IT student who likes to tinker with all sorts of things, above all AI and IoT.",
    },
    {
      id: "Di Tekinfo Hackathon 2026, saya melakukan fine-tuning model supaya bisa bercerita dalam bahasa Minang. Di laptop sendiri, saya menjalankan model lokal lewat Ollama. Di IoT saya masih di tahap awal: ESP dan Arduino, kebanyakan lewat simulator.",
      en: "At Tekinfo Hackathon 2026 I fine-tuned a model to tell stories in Minang. On my own laptop I run local models with Ollama. In IoT I’m still starting out: ESP and Arduino, mostly in a simulator.",
    },
    {
      id: "Saya kuliah di Politeknik Negeri Padang, program studi D4 Teknologi Rekayasa Perangkat Lunak. Bagian yang paling saya nikmati adalah memastikan data dan strukturnya benar sebelum satu baris kode ditulis: entitas apa saja yang ada, siapa memiliki apa, dan kunci mana yang menghubungkannya.",
      en: "I study at Politeknik Negeri Padang, in the four-year applied degree in Software Engineering Technology. The part I enjoy most is getting the data and its structure right before a line of code is written: which entities exist, who owns what, and which keys connect them.",
    },
    {
      id: "Saya lebih suka diagram yang bisa dibaca orang lain tanpa penjelasan lisan. Jadi saya menamai relasi dengan kata kerja yang jelas dan menandai setiap kunci. Sehari-hari saya bekerja di Linux, memakai React untuk antarmuka dan Jupyter untuk menguji ide dengan data.",
      en: "I prefer diagrams that other people can read without me explaining them. So I name relationships with clear verbs and mark every key. Day to day I work on Linux, with React for interfaces and Jupyter to test ideas with data.",
    },
  ] as Teks[],
  fakta: [
    [{ id: "Nama", en: "Name" }, { id: "Dzaki Naufal Putra", en: "Dzaki Naufal Putra" }],
    [{ id: "Kampus", en: "Campus" }, { id: "Politeknik Negeri Padang", en: "Politeknik Negeri Padang, Indonesia" }],
    [{ id: "Studi", en: "Studying" }, { id: "D4 Teknologi Rekayasa Perangkat Lunak, semester 5", en: "Software Engineering Technology, 5th semester" }],
    [{ id: "Minat", en: "Interests" }, { id: "AI, IoT, perancangan basis data, pengembangan web", en: "AI, IoT, database design, web development" }],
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
      en: "A personal finance tracker that runs on my own laptop. Transactions go in from the web, or through a Telegram chat I’m still testing. Its AI can use a local model on a 4 GB GPU, so the data never has to leave the laptop.",
    },
    peran: { id: "Proyek pribadi, saya kerjakan sendiri.", en: "A personal project, built on my own." },
    stack: { id: "Python, FastAPI, SQLite, React, Ollama", en: "Python, FastAPI, SQLite, React, Ollama" },
  },
  {
    id: "P4", bidang: ["db"],
    judul: { id: "Perancangan basis data transaksi", en: "Transaction database design" },
    deskripsi: {
      id: "Diagram ER notasi Chen untuk User, Transaction, dan TransactionItems. Relasi diberi nama dalam bahasa Indonesia dan setiap kunci primer serta kunci asing ditandai.",
      en: "An ER diagram in Chen notation for User, Transaction and TransactionItems. Relationships are named in Indonesian, and every primary and foreign key is marked.",
    },
    stack: { id: "Notasi Chen, SVG", en: "Chen notation, SVG" },
  },
  {
    id: "P5", bidang: ["db", "web"],
    judul: { id: "Aplikasi kasir web", en: "Web point of sale" },
    deskripsi: {
      id: "Implementasi skema transaksi di atas: login pengguna, pencatatan transaksi beserta item, dan riwayat penjualan.",
      en: "The transaction schema above, implemented: user login, recording transactions with their items, and sales history.",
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
  { nama: { id: "Alat kerja", en: "Tools" }, isi: [{ id: "Git dan GitHub", en: "Git and GitHub" }, { id: "Linux", en: "Linux" }, { id: "Figma", en: "Figma" }, { id: "Postman", en: "Postman" }] },
];

export const langkah: { judul: Teks; isi: Teks }[] = [
  { judul: { id: "Pahami kebutuhan", en: "Understand the need" }, isi: { id: "Siapa penggunanya dan apa yang harus bisa mereka lakukan.", en: "Who the users are and what they must be able to do." } },
  { judul: { id: "Rancang data", en: "Design the data" }, isi: { id: "Entitas, atribut, relasi, lalu kunci primer dan kunci asing.", en: "Entities, attributes, relationships, then primary and foreign keys." } },
  { judul: { id: "Bangun", en: "Build" }, isi: { id: "Tabel dan API dulu, tampilan setelah datanya stabil.", en: "Tables and API first, the interface once the data is stable." } },
  { judul: { id: "Uji", en: "Test" }, isi: { id: "Coba alur utama dengan data nyata sebelum diserahkan.", en: "Try the main flow with real data before handing it over." } },
];

export const kontak = [
  { nama: "Email", teks: "dzakinaufal976@gmail.com", href: "mailto:dzakinaufal976@gmail.com" },
  { nama: "LinkedIn", teks: "linkedin.com/in/dzakinaufal14", href: "https://www.linkedin.com/in/dzakinaufal14" },
  { nama: "GitHub", teks: "github.com/DzakiNaufal", href: "https://github.com/DzakiNaufal" },
  { nama: "Instagram", teks: "@dzaakk1", href: "https://www.instagram.com/dzaakk1" },
];

// Skema data. `hasil` dihitung dari daftar proyek di atas, jadi ikut berubah kalau proyeknya berubah.
type Sel = string | { teks: Teks; ke?: string };
export type Info = { sql: string; arti: Teks; kolom: string[]; hasil: Sel[][] };
const lima = proyek.slice(0, 5);
const judul = (p: Proyek): Sel => ({ teks: p.judul, ke: p.id });
export const adaTahun = proyek.every((p) => p.tahun);

const gabung: Info = {
  sql: "SELECT dzakk.id, judul FROM dzakk JOIN proyek ON dzakk_id = dzakk.id LIMIT 5;",
  arti: { id: "Relasi mengerjakan: satu Dzakk mengerjakan banyak Proyek (1 ke N).", en: "The relationship mengerjakan (works on): one Dzakk works on many Projects (1 to N)." },
  kolom: ["id", "judul"], hasil: lima.map((p) => ["1", judul(p)]),
};
export const awal: Info = {
  sql: "SELECT id, judul FROM proyek LIMIT 5;",
  arti: { id: "Pilih tabel, kolom, atau relasi untuk menjalankan query lain.", en: "Pick a table, column or relationship to run another query." },
  kolom: ["id", "judul"], hasil: lima.map((p, i) => [String(i + 1), judul(p)]),
};
export const simpul: Record<NodeKey, Info> = {
  dz: {
    sql: "SELECT * FROM dzakk;", kolom: ["id", "prodi", "basis_data", "web", "ai", "iot"], hasil: [["1", "D4 TRPL", "true", "true", "true", "true"]],
    arti: { id: "Tabel Dzakk: mahasiswa D4 TRPL yang fokus pada basis data dan web, serta suka ngulik AI dan IoT.", en: "The Dzakk table: a software engineering student focused on databases and the web, who likes tinkering with AI and IoT." },
  },
  pr: {
    sql: "SELECT id, judul, stack FROM proyek LIMIT 5;", kolom: ["id", "judul", "stack"], hasil: lima.map((p, i) => [String(i + 1), judul(p), { teks: p.stack }]),
    arti: { id: "Tabel Proyek: karya yang saya kerjakan selama kuliah.", en: "The Proyek table: work I’ve done during my studies." },
  },
  rel: gabung,
  trpl: { sql: "SELECT prodi FROM dzakk;", kolom: ["prodi"], hasil: [["D4 TRPL"]], arti: { id: "D4 TRPL: program studi Teknologi Rekayasa Perangkat Lunak, jenjang D4.", en: "D4 TRPL: Software Engineering Technology, a four-year applied degree." } },
  db: { sql: "SELECT basis_data FROM dzakk;", kolom: ["basis_data"], hasil: [["true"]], arti: { id: "Basis data: diagram ER, normalisasi, dan SQL.", en: "Databases: ER diagrams, normalization and SQL." } },
  web: { sql: "SELECT web FROM dzakk;", kolom: ["web"], hasil: [["true"]], arti: { id: "Web: antarmuka dan backend aplikasi web.", en: "Web: the interface and backend of web apps." } },
  ai: { sql: "SELECT ai FROM dzakk;", kolom: ["ai"], hasil: [["true"]], arti: { id: "AI: mengulik model lokal dan melakukan fine-tuning.", en: "AI: working with local models and fine-tuning them." } },
  iot: { sql: "SELECT iot FROM dzakk;", kolom: ["iot"], hasil: [["true"]], arti: { id: "IoT: bidang lain yang suka saya ulik.", en: "IoT: another thing I like tinkering with." } },
  judul: { sql: "SELECT judul FROM proyek LIMIT 5;", kolom: ["judul"], hasil: lima.map((p) => [judul(p)]), arti: { id: "Kolom judul: nama proyek.", en: "The judul column: the project’s title." } },
  tahun: { sql: "SELECT judul, tahun FROM proyek LIMIT 5;", kolom: ["judul", "tahun"], hasil: lima.map((p) => [judul(p), String(p.tahun ?? "")]), arti: { id: "Kolom tahun: kapan proyek dikerjakan.", en: "The tahun column: the year the project was done." } },
  stack: { sql: "SELECT judul, stack FROM proyek LIMIT 5;", kolom: ["judul", "stack"], hasil: lima.map((p) => [judul(p), { teks: p.stack }]), arti: { id: "Kolom stack: bahasa dan alat yang dipakai di proyek itu.", en: "The stack column: the languages and tools the project uses." } },
};
