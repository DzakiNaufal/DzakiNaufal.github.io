// Menulis hasil render React ke HTML, jadi isi halaman langsung tampil sebelum JavaScript jalan.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const file = `${process.argv[2] ?? "dist"}/index.html`;
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Penanda <!--app--> tidak ditemukan");
writeFileSync(file, html.replace("<!--app-->", () => render()));
rmSync("dist-ssr", { recursive: true });
