// Semua isi portofolio ada di berkas ini. Ubah di sini, tampilan mengikuti.
export type Bahasa = "id" | "en";
export type Teks = Record<Bahasa, string>;
export type Bidang = "db" | "web";
export type NodeKey = "dz" | "rel" | "pr" | "trpl" | "db" | "web" | "judul" | "tahun" | "stack";

export const profil = {
  nama: "Dzaki Naufal",
  email: "dzakinaufal976@gmail.com",
  github: "https://github.com/DzakiNaufal",
  siapa: { id: "Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak.", en: "Software engineering student." } as Teks,
  ringkas: { id: "Saya mulai dari rancangan datanya, lalu membangun aplikasinya.", en: "I start with the data design, then build the app." } as Teks,
  tentang: [
    {
      id: "Saya kuliah di program studi D4 Teknologi Rekayasa Perangkat Lunak. Bagian yang paling saya nikmati adalah memastikan data dan strukturnya benar sebelum satu baris kode ditulis: entitas apa saja yang ada, siapa memiliki apa, dan kunci mana yang menghubungkannya.",
      en: "I’m studying software engineering in a four-year applied degree program. The part I enjoy most is getting the data and its structure right before a line of code is written: which entities exist, who owns what, and which keys connect them.",
    },
    {
      id: "Saya lebih suka diagram yang bisa dibaca orang lain tanpa penjelasan lisan. Jadi saya menamai relasi dengan kata kerja yang jelas dan menandai setiap kunci.",
      en: "I prefer diagrams that other people can read without me explaining them. So I name relationships with clear verbs and mark every key.",
    },
  ] as Teks[],
};

export const ui = {
  proyek: { id: "Proyek", en: "Projects" },
  keahlian: { id: "Keahlian", en: "Skills" },
  tentang: { id: "Tentang", en: "About" },
  tentangSaya: { id: "Tentang saya", en: "About me" },
  cara: { id: "Cara saya mengerjakan proyek", en: "How I work on a project" },
  catatanDemo: { id: "Tiap proyek punya demo kecil yang bisa dicoba di sini. Datanya contoh, bukan aplikasi aslinya.", en: "Each project has a small demo you can try here. The data is made up, and it isn’t the full app." },
  kontak: { id: "Kontak", en: "Contact" },
  tema: { id: "Tema", en: "Theme" },
  gantiTema: { id: "Tema, ganti mode gelap atau terang", en: "Theme, switch between dark and light mode" },
  kode: { id: "Lihat kode di GitHub", en: "See the code on GitHub" },
  salin: { id: "Salin alamat", en: "Copy address" },
  tersalin: { id: "Tersalin", en: "Copied" },
  gagalSalin: { id: "Tidak bisa menyalin. Tekan lama alamatnya.", en: "Couldn’t copy. Press and hold the address." },
  terkait: { id: "Proyeknya: ", en: "Projects: " },
  diagram: { id: "Bagian diagram ER", en: "Parts of the ER diagram" },
} satisfies Record<string, Teks>;

// `kode` opsional: isi dengan tautan repositori untuk memunculkan "Lihat kode di GitHub".
export type Proyek = { id: string; bidang: Bidang[]; judul: Teks; deskripsi: Teks; alat: Teks; kode?: string };
export const proyek: Proyek[] = [
  {
    id: "basis-data-transaksi", bidang: ["db"],
    judul: { id: "Perancangan basis data transaksi", en: "Transaction database design" },
    deskripsi: {
      id: "Diagram ER notasi Chen untuk User, Transaction, dan TransactionItems. Relasi diberi nama dalam bahasa Indonesia dan setiap kunci primer serta kunci asing ditandai.",
      en: "An ER diagram in Chen notation for User, Transaction and TransactionItems. Relationships are named in Indonesian, and every primary and foreign key is marked.",
    },
    alat: { id: "Notasi Chen, SVG", en: "Chen notation, SVG" },
  },
  {
    id: "kasir", bidang: ["db", "web"],
    judul: { id: "Aplikasi kasir web", en: "Web point of sale" },
    deskripsi: {
      id: "Implementasi skema transaksi di atas: login pengguna, pencatatan transaksi beserta item, dan riwayat penjualan.",
      en: "The transaction schema above, implemented: user login, recording transactions with their items, and sales history.",
    },
    alat: { id: "Laravel, MySQL", en: "Laravel, MySQL" },
  },
  {
    id: "ruang", bidang: ["db", "web"],
    judul: { id: "Peminjaman ruang kampus", en: "Campus room booking" },
    deskripsi: { id: "Formulir pengajuan, pengecekan jadwal bentrok, dan persetujuan oleh admin.", en: "A request form, schedule conflict checks, and approval by an admin." },
    alat: { id: "PHP, MySQL", en: "PHP, MySQL" },
  },
  {
    id: "api-catatan", bidang: ["web"],
    judul: { id: "API catatan pribadi", en: "Personal notes API" },
    deskripsi: { id: "REST API untuk membuat, mengubah, dan mencari catatan dengan autentikasi token.", en: "A REST API to create, edit and search notes, with token authentication." },
    alat: { id: "Laravel, Postman", en: "Laravel, Postman" },
  },
];

export const langkah: { judul: Teks; isi: Teks }[] = [
  { judul: { id: "Pahami kebutuhan", en: "Understand the need" }, isi: { id: "Siapa penggunanya dan apa yang harus bisa mereka lakukan.", en: "Who the users are and what they must be able to do." } },
  { judul: { id: "Rancang data", en: "Design the data" }, isi: { id: "Entitas, atribut, relasi, lalu kunci primer dan kunci asing.", en: "Entities, attributes, relationships, then primary and foreign keys." } },
  { judul: { id: "Bangun", en: "Build" }, isi: { id: "Tabel dan API dulu, tampilan setelah datanya stabil.", en: "Tables and API first, the interface once the data is stable." } },
  { judul: { id: "Uji", en: "Test" }, isi: { id: "Coba alur utama dengan data nyata sebelum diserahkan.", en: "Try the main flow with real data before handing it over." } },
];

export const keahlian: { nama: Teks; isi: Teks }[] = [
  { nama: { id: "Basis data", en: "Databases" }, isi: { id: "Diagram ER (notasi Chen), normalisasi, MySQL dan SQL", en: "ER diagrams (Chen notation), normalization, MySQL and SQL" } },
  { nama: { id: "Web", en: "Web" }, isi: { id: "HTML, CSS, JavaScript, React, PHP dan Laravel, REST API", en: "HTML, CSS, JavaScript, React, PHP and Laravel, REST APIs" } },
  { nama: { id: "Pengolahan data", en: "Working with data" }, isi: { id: "Python, NumPy, Pandas, Jupyter", en: "Python, NumPy, Pandas, Jupyter" } },
  { nama: { id: "Alat kerja", en: "Tools" }, isi: { id: "Git dan GitHub, Linux, Figma, Postman", en: "Git and GitHub, Linux, Figma, Postman" } },
];

// Diagram ER di pembuka. `terkait` memunculkan tautan ke proyek bidang itu.
export const awal: Teks = {
  id: "Ini diagram ER tentang saya. Tarik atau sentuh bagiannya untuk melihat artinya.",
  en: "This is an ER diagram of me. Drag or tap its parts to see what they mean.",
};
export const simpul: Record<NodeKey, { teks: Teks; arti: Teks; terkait?: Bidang }> = {
  dz: { teks: { id: "Dzaki", en: "Dzaki" }, arti: { id: "Entitas Dzaki: mahasiswa D4 TRPL yang fokus pada perancangan basis data dan pengembangan web.", en: "The entity Dzaki: a software engineering student focused on database design and web development." } },
  rel: { teks: { id: "mengerjakan", en: "works on" }, arti: { id: "Relasi mengerjakan: satu Dzaki mengerjakan banyak Proyek (1 ke N).", en: "The relationship works on: one Dzaki works on many Projects (1 to N)." } },
  pr: { teks: { id: "Proyek", en: "Project" }, arti: { id: "Entitas Proyek: karya yang saya kerjakan selama kuliah.", en: "The entity Project: work I’ve done during my studies." } },
  trpl: { teks: { id: "D4 TRPL", en: "D4 TRPL" }, arti: { id: "Atribut D4 TRPL: program studi Teknologi Rekayasa Perangkat Lunak, jenjang D4.", en: "The attribute D4 TRPL: Software Engineering Technology, a four-year applied degree." } },
  db: { teks: { id: "basis data", en: "databases" }, arti: { id: "Atribut basis data: diagram ER, normalisasi, dan SQL.", en: "The attribute databases: ER diagrams, normalization and SQL." }, terkait: "db" },
  web: { teks: { id: "web", en: "web" }, arti: { id: "Atribut web: antarmuka dan backend aplikasi web.", en: "The attribute web: the interface and backend of web apps." }, terkait: "web" },
  judul: { teks: { id: "judul", en: "title" }, arti: { id: "Atribut judul: nama proyek.", en: "The attribute title: the project’s name." } },
  tahun: { teks: { id: "tahun", en: "year" }, arti: { id: "Atribut tahun: kapan proyek dikerjakan.", en: "The attribute year: when the project was done." } },
  stack: { teks: { id: "stack", en: "stack" }, arti: { id: "Atribut stack: bahasa dan alat yang dipakai di proyek itu.", en: "The attribute stack: the languages and tools the project uses." } },
};
