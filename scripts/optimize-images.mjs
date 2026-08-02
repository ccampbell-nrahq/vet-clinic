import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");

const TARGETS = [
  {
    dir: "public/images/vet",
    maxWidth: 1400,
    quality: 82,
  },
  {
    dir: "public/images/testimonials",
    maxWidth: 400,
    quality: 85,
  },
];

async function optimizeImage(filePath, { maxWidth, quality }) {
  const input = sharp(filePath);
  const metadata = await input.metadata();
  const beforeBytes = fs.statSync(filePath).size;

  const pipeline = input.rotate().resize({
    width: metadata.width > maxWidth ? maxWidth : undefined,
    withoutEnlargement: true,
    fit: "inside",
  });

  const buffer = await pipeline
    .jpeg({
      quality,
      mozjpeg: true,
      progressive: true,
    })
    .toBuffer();

  if (buffer.length >= beforeBytes) {
    return { filePath, beforeBytes, afterBytes: beforeBytes, skipped: true };
  }

  const tempPath = `${filePath}.tmp`;
  fs.writeFileSync(tempPath, buffer);
  fs.renameSync(tempPath, filePath);
  return { filePath, beforeBytes, afterBytes: buffer.length, skipped: false };
}

function formatKb(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

async function main() {
  const results = [];

  for (const target of TARGETS) {
    const dirPath = path.join(ROOT, target.dir);
    if (!fs.existsSync(dirPath)) continue;

    const files = fs
      .readdirSync(dirPath)
      .filter((file) => /\.jpe?g$/i.test(file))
      .map((file) => path.join(dirPath, file));

    for (const filePath of files) {
      results.push(await optimizeImage(filePath, target));
    }
  }

  let saved = 0;
  for (const result of results) {
    const relative = path.relative(ROOT, result.filePath);
    const delta = result.beforeBytes - result.afterBytes;
    saved += Math.max(delta, 0);

    if (result.skipped) {
      console.log(`skip  ${relative} (${formatKb(result.beforeBytes)})`);
      continue;
    }

    const pct = Math.round((delta / result.beforeBytes) * 100);
    console.log(
      `saved ${relative}: ${formatKb(result.beforeBytes)} -> ${formatKb(result.afterBytes)} (-${pct}%)`
    );
  }

  console.log(`\nTotal saved: ${formatKb(saved)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
