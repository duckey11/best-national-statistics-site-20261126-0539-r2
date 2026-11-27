// NusaStat — entrypoint.
// Menyiapkan situs yang sudah jadi ke dalam direktori output, lalu menulis
// dossier make.fun (dossier.json) untuk entry ini.
//
// Dijalankan dari root repo, contoh:
//   MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
// Tanpa MAKEFUN_OUTPUT_DIR, output ditulis ke /output.
//
// Node 22, standard library saja, tanpa dependensi.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { buildDossier } from "./vendor/makefun-frontend.ts";

// Root repo adalah folder tempat file ini berada.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// Tujuan staging: environment variable menang, /output jadi fallback.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

// Batas dossier yang dipakai saat memanggil buildDossier untuk bounty ini.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Menyalin satu pohon direktori utuh ke tempat tujuan,
// dengan membuat direktori tujuan terlebih dahulu.
function mirrorTree(source: string, target: string): void {
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

function main(): void {
  mkdirSync(outDir, { recursive: true });

  // Situsnya sendiri.
  mirrorTree(join(repoRoot, "app"), join(outDir, "app"));

  // Screenshot bersifat opsional: ikut disalin kalau foldernya ada.
  const shotsSource = join(repoRoot, "screenshots");
  if (existsSync(shotsSource)) {
    mirrorTree(shotsSource, join(outDir, "screenshots"));
  }

  // Dossier diturunkan dari apa yang persis baru saja di-staging.
  const dossier = buildDossier(outDir, dossierCaps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

main();
