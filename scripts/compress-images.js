/*
Batch-compress images under ./images for WeChat Mini Program
- Keeps the original filename and extension
- Skips files already <= targetMaxKB
- Creates a backup at images/_originals for first-time run
- Uses stronger PNG palette compression and JPEG re-encode (for JPG only)

Usage:
  npm i -D sharp glob
  node scripts/compress-images.js
*/

const fs = require('fs');
const path = require('path');
const glob = require('glob');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const IMG_DIR = path.join(ROOT, 'images');
const BACKUP_DIR = path.join(IMG_DIR, '_originals');

const TARGET_MAX_KB = 180; // aim for < 200KB
const MAX_WIDTH = 1280; // don't need huge assets in mini programs

// Ensure backup dir exists
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

function toKB(bytes) {
  return Math.round((bytes / 1024) * 10) / 10;
}

async function backupOnce(absPath) {
  const rel = path.relative(IMG_DIR, absPath);
  const backupPath = path.join(BACKUP_DIR, rel);
  if (fs.existsSync(backupPath)) return; // already backed up
  const dir = path.dirname(backupPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(absPath, backupPath);
}

async function compressOne(absPath) {
  const stat = fs.statSync(absPath);
  const kb = toKB(stat.size);
  if (kb <= TARGET_MAX_KB) return { skipped: true, reason: 'small-enough', kb };

  await backupOnce(absPath);

  const ext = path.extname(absPath).toLowerCase();

  const img = sharp(absPath, { failOn: 'none' }).rotate();
  const meta = await img.metadata();

  const width = meta.width || MAX_WIDTH;
  const resized = img.resize({ width: Math.min(width, MAX_WIDTH), withoutEnlargement: true });

  let pipeline;
  if (ext === '.png') {
    // Use palette PNG compression; keeps extension and avoids format-mismatch
    pipeline = resized.png({ compressionLevel: 9, palette: true, quality: 80 });
  } else if (ext === '.jpg' || ext === '.jpeg') {
    pipeline = resized.jpeg({ quality: 80, mozjpeg: true });
  } else {
    return { skipped: true, reason: 'unsupported-ext', kb };
  }

  const tmp = absPath + '.tmp';
  await pipeline.toFile(tmp);

  const newStat = fs.statSync(tmp);
  if (newStat.size < stat.size) {
    fs.renameSync(tmp, absPath);
    return { replaced: true, beforeKB: kb, afterKB: toKB(newStat.size) };
  } else {
    fs.unlinkSync(tmp);
    return { skipped: true, reason: 'no-better', kb };
  }
}

(async () => {
  const files = glob.sync(path.join(IMG_DIR, '**/*.{png,jpg,jpeg}').replace(/\\/g, '/'));
  let saved = 0;
  for (const f of files) {
    try {
      const res = await compressOne(f);
      if (res && res.replaced) {
        const diff = (res.beforeKB - res.afterKB);
        saved += diff;
        console.log('Compressed:', path.relative(ROOT, f), '=>', res.afterKB + 'KB', `(saved ${Math.round(diff)}KB)`);
      }
    } catch (e) {
      console.warn('Fail:', f, e.message);
    }
  }
  console.log('Done. Estimated total saved ~', Math.round(saved), 'KB');
})();

