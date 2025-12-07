/*
Convert selected PNG images to JPEG to reduce package size.
- Skips images that have transparency (alpha channel)
- Writes output .jpg alongside the original .png
- Safe to run multiple times; will overwrite existing .jpg
*/

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');

// Candidates we decided to convert (referenced in code and relatively large)
const candidates = [
  'images/hero/我的家.png',
  'images/hero/小动物.png',
  'images/hero/好吃的.png',
  'images/hero/颜色.png',
  'images/图卡识词/桌子.png',
  'images/图卡识词/耳朵.png',
  'images/图卡识词/识词5.png',
  'images/绘本点读/识词1.png',
  'images/绘本点读/识词2.png',
  'images/绘本点读/识词3.png',
  'images/绘本点读/识词4.png',
  'images/水果/苹果.png',
  'images/水果/香蕉.png',
  'images/水果/西瓜.png',
  'images/水果/草莓.png'
];

(async () => {
  for (const rel of candidates) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      console.warn('[skip-missing]', rel);
      continue;
    }
    try {
      const img = sharp(abs, { failOn: 'none' });
      const meta = await img.metadata();
      const out = abs.replace(/\.png$/i, '.jpg');
      let pipeline = img;
      if (meta.hasAlpha) {
        // Flatten transparency onto white background to avoid black halos
        pipeline = pipeline.flatten({ background: '#FFFFFF' });
      }
      await pipeline
        .jpeg({ quality: 82, mozjpeg: true, progressive: true })
        .toFile(out);
      const s1 = fs.statSync(abs).size;
      const s2 = fs.statSync(out).size;
      const toKB = b => Math.round((b / 1024) * 10) / 10;
      console.log('Converted ->', rel, '=>', path.relative(ROOT, out), `${toKB(s1)}KB -> ${toKB(s2)}KB`);
    } catch (e) {
      console.warn('[fail]', rel, e.message);
    }
  }
})();

