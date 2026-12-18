/**
 * Renombra las capturas de pantalla de WordPress a nombres slug-friendly
 * y las recomprime a WebP (calidad 82) para reducir el peso de la galería.
 *
 * Uso: node scripts/optimize-images.mjs
 */
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.resolve("public/images/projects");
const SRC_DIR = path.join(PUBLIC, "wordpress");
const OUT_DIR = path.join(SRC_DIR, "optimized");

async function main() {
  const files = (await readdir(SRC_DIR)).filter((f) => f.endsWith(".png"));
  files.sort();

  await mkdir(OUT_DIR, { recursive: true });

  let before = 0;
  let after = 0;

  for (const [index, file] of files.entries()) {
    const src = path.join(SRC_DIR, file);
    const slugName = `wordpress-${String(index + 1).padStart(2, "0")}.webp`;
    const dest = path.join(OUT_DIR, slugName);

    const { size: originalSize } = await import("node:fs").then((fs) =>
      fs.promises.stat(src)
    );
    before += originalSize;

    const info = await sharp(src)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(dest);

    after += info.size;
    console.log(
      `${file}\n  -> ${slugName}  ${(originalSize / 1024).toFixed(0)}KB -> ${(info.size / 1024).toFixed(0)}KB`
    );
  }

  console.log(
    `\nTotal: ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024 / 1024).toFixed(2)}MB`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
