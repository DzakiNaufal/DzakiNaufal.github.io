// Semua isi portofolio ada di berkas ini. Ubah di sini, tampilan mengikuti.
export type Bahasa = "id" | "en";
export type Teks = Record<Bahasa, string>;
export type Bidang = "db" | "web";
export type NodeKey = "dz" | "pr" | "rel" | "trpl" | "db" | "web" | "judul" | "tahun" | "stack";

export const profil = {
  nama: "Dzakk",
  ringkas: {
    id: "Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak. Saya mulai dari rancangan datanya, lalu membangun aplikasinya.",
    en: "Software engineering student. I start with the data design, then build the app.",
  } as Teks,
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
  fakta: [
    [{ id: "Nama", en: "Name" }, { id: "Dzaki Naufal", en: "Dzaki Naufal" }],
    [{ id: "Studi", en: "Studying" }, { id: "D4 Teknologi Rekayasa Perangkat Lunak", en: "Software Engineering Technology (applied degree)" }],
    [{ id: "Minat", en: "Interests" }, { id: "Perancangan basis data, pengembangan web", en: "Database design, web development" }],
    [{ id: "Bahasa", en: "Languages" }, { id: "Indonesia", en: "Indonesian" }],
  ] as [Teks, Teks][],
};

export const menu: [id: string, teks: Teks][] = [
  ["tentang", { id: "Tentang", en: "About" }],
  ["proyek", { id: "Proyek", en: "Projects" }],
  ["keahlian", { id: "Keahlian", en: "Skills" }],
  ["cara-kerja", { id: "Cara kerja", en: "Process" }],
  ["kontak", { id: "Kontak", en: "Contact" }],
];

export type Proyek = { id: string; bidang: Bidang[]; judul: Teks; deskripsi: Teks; stack: Teks };
export const proyek: Proyek[] = [
  {
    id: "P1", bidang: ["db"],
    judul: { id: "Perancangan basis data transaksi", en: "Transaction database design" },
    deskripsi: {
      id: "Diagram ER notasi Chen untuk User, Transaction, dan TransactionItems. Relasi diberi nama dalam bahasa Indonesia dan setiap kunci primer serta kunci asing ditandai.",
      en: "An ER diagram in Chen notation for User, Transaction and TransactionItems. Relationships are named in Indonesian, and every primary and foreign key is marked.",
    },
    stack: { id: "Notasi Chen, SVG", en: "Chen notation, SVG" },
  },
  {
    id: "P2", bidang: ["db", "web"],
    judul: { id: "Aplikasi kasir web", en: "Web point of sale" },
    deskripsi: {
      id: "Implementasi skema transaksi di atas: login pengguna, pencatatan transaksi beserta item, dan riwayat penjualan.",
      en: "The transaction schema above, implemented: user login, recording transactions with their items, and sales history.",
    },
    stack: { id: "Laravel, MySQL", en: "Laravel, MySQL" },
  },
  {
    id: "P3", bidang: ["db", "web"],
    judul: { id: "Peminjaman ruang kampus", en: "Campus room booking" },
    deskripsi: { id: "Formulir pengajuan, pengecekan jadwal bentrok, dan persetujuan oleh admin.", en: "A request form, schedule conflict checks, and approval by an admin." },
    stack: { id: "PHP, MySQL", en: "PHP, MySQL" },
  },
  {
    id: "P4", bidang: ["web"],
    judul: { id: "API catatan pribadi", en: "Personal notes API" },
    deskripsi: { id: "REST API untuk membuat, mengubah, dan mencari catatan dengan autentikasi token.", en: "A REST API to create, edit and search notes, with token authentication." },
    stack: { id: "Laravel, Postman", en: "Laravel, Postman" },
  },
];

export const keahlian: { nama: Teks; isi: Teks[] }[] = [
  { nama: { id: "Basis data", en: "Databases" }, isi: [{ id: "Diagram ER (notasi Chen)", en: "ER diagrams (Chen notation)" }, { id: "normalisasi", en: "normalization" }, { id: "MySQL dan SQL", en: "MySQL and SQL" }] },
  { nama: { id: "Web", en: "Web" }, isi: [{ id: "HTML, CSS, JavaScript", en: "HTML, CSS, JavaScript" }, { id: "PHP dan Laravel", en: "PHP and Laravel" }, { id: "REST API", en: "REST APIs" }] },
  { nama: { id: "Alat kerja", en: "Tools" }, isi: [{ id: "Git dan GitHub", en: "Git and GitHub" }, { id: "Figma", en: "Figma" }, { id: "Postman", en: "Postman" }] },
];

export const langkah: { judul: Teks; isi: Teks }[] = [
  { judul: { id: "Pahami kebutuhan", en: "Understand the need" }, isi: { id: "Siapa penggunanya dan apa yang harus bisa mereka lakukan.", en: "Who the users are and what they must be able to do." } },
  { judul: { id: "Rancang data", en: "Design the data" }, isi: { id: "Entitas, atribut, relasi, lalu kunci primer dan kunci asing.", en: "Entities, attributes, relationships, then primary and foreign keys." } },
  { judul: { id: "Bangun", en: "Build" }, isi: { id: "Tabel dan API dulu, tampilan setelah datanya stabil.", en: "Tables and API first, the interface once the data is stable." } },
  { judul: { id: "Uji", en: "Test" }, isi: { id: "Coba alur utama dengan data nyata sebelum diserahkan.", en: "Try the main flow with real data before handing it over." } },
];

export const kontak = [
  { teks: "dzakinaufal976@gmail.com", href: "mailto:dzakinaufal976@gmail.com" },
  { teks: "github.com/DzakiNaufal", href: "https://github.com/DzakiNaufal" },
];

type Info = { sql: string; arti: Teks };
export const awal: Info = {
  sql: "SELECT * FROM dzakk JOIN proyek ON proyek.dzakk_id = dzakk.id;",
  arti: {
    id: "Ini skema data tentang saya. Pilih tabel, kolom, atau relasi untuk melihat artinya. Satu Dzakk mengerjakan banyak Proyek.",
    en: "This is a data schema of me. Pick a table, column or relationship to see what it means. One Dzakk works on many Projects.",
  },
};
export const simpul: Record<NodeKey, Info> = {
  dz: { sql: "SELECT * FROM dzakk;", arti: { id: "Tabel Dzakk: mahasiswa D4 TRPL yang fokus pada perancangan basis data dan pengembangan web.", en: "The Dzakk table: a software engineering student focused on database design and web development." } },
  pr: { sql: "SELECT * FROM proyek;", arti: { id: "Tabel Proyek: karya yang saya kerjakan selama kuliah. Daftarnya ada di bagian Proyek.", en: "The Proyek table: work I’ve done during my studies. It’s listed under Projects." } },
  rel: { sql: awal.sql, arti: { id: "Relasi mengerjakan: satu Dzakk mengerjakan banyak Proyek (1 ke N).", en: "The relationship mengerjakan (works on): one Dzakk works on many Projects (1 to N)." } },
  trpl: { sql: "SELECT prodi FROM dzakk;", arti: { id: "D4 TRPL: program studi Teknologi Rekayasa Perangkat Lunak, jenjang D4.", en: "D4 TRPL: Software Engineering Technology, a four-year applied degree." } },
  db: { sql: "SELECT basis_data FROM dzakk;", arti: { id: "Basis data: diagram ER, normalisasi, dan SQL. Proyek terkait disorot di bagian Proyek.", en: "Databases: ER diagrams, normalization and SQL. Related work is highlighted under Projects." } },
  web: { sql: "SELECT web FROM dzakk;", arti: { id: "Web: antarmuka dan backend aplikasi web. Proyek terkait disorot di bagian Proyek.", en: "Web: the interface and backend of web apps. Related work is highlighted under Projects." } },
  judul: { sql: "SELECT judul FROM proyek;", arti: { id: "Kolom judul: nama proyek.", en: "The judul column: the project’s title." } },
  tahun: { sql: "SELECT tahun FROM proyek;", arti: { id: "Kolom tahun: kapan proyek dikerjakan.", en: "The tahun column: the year the project was done." } },
  stack: { sql: "SELECT stack FROM proyek;", arti: { id: "Kolom stack: bahasa dan alat yang dipakai di proyek itu.", en: "The stack column: the languages and tools the project uses." } },
};
