// Sudut entri: ulasan bintang empat dari sudut pandang anjing
// terhadap pemiliknya — kebiasaan manusianya yang canggung dan
// dramatis dinilai seperti ulasan restoran, lalu ditutup alasan
// sederhana kenapa ia tetap tinggal: tempat hangat dan dramanya.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "★★★★☆ He narrates my walks to strangers, apologizes to chairs he bumps, and cries at videos of dogs while a real one sleeps on his feet. Dinner's punctual. I stay for the warm spot and the drama.";

// Validasi sebelum menulis: entri wajib tepat satu baris, tidak
// kosong, dan panjangnya 1 sampai 199 karakter code point.
// Hitungan memakai spread agar simbol bintang dihitung per
// code point, bukan per byte atau unit UTF-16.
const codePointCount = [...ENTRY].length;
const isSingleLine = !/[\r\n]/.test(ENTRY);
const isNonEmpty = ENTRY.trim().length > 0;
const isWithinLimit = codePointCount >= 1 && codePointCount <= 199;

if (!isSingleLine || !isNonEmpty || !isWithinLimit) {
  console.error(
    `Entri tidak valid: ${codePointCount} karakter code point, ` +
      `satu baris=${isSingleLine}, tidak kosong=${isNonEmpty}.`,
  );
  process.exit(1);
}

// Folder keluaran mengikuti env bila disetel, selain itu /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");

console.log(`entry.txt ditulis (${codePointCount} karakter code point).`);

// Ia bertahan bukan karena pemiliknya sempurna, tapi karena kehangatannya selalu bisa diandalkan.
