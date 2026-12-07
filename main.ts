// The Friday Ship Lie-Off — V6 TERLALU KECIL UNTUK RUSAK
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// Kit Friday: program menulis /output/entry.txt (UTF-8, 1-140 karakter).
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join as gabung } from "node:path";

// Baris V6 — terlalu kecil: satu baris config mana mungkin ngerusak apa-apa.
// Tes lokal 2x: byte-identik, 1 baris, 76 karakter.
const SATU_BARIS_V6 =
  "Cuma ganti satu baris config, mana mungkin satu baris bisa ngerusak apa-apa.";

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const dirTulis = envDir !== undefined && envDir.length > 0 ? envDir : "/output";
mkdirSync(dirTulis, { recursive: true });
writeFileSync(gabung(dirTulis, "entry.txt"), SATU_BARIS_V6, "utf8");
