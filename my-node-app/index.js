const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.mp3';
    const fname = `rec-${Date.now()}${ext}`;
    cb(null, fname);
  }
});
const upload = multer({ storage });

app.get('/health', (req, res) => {
  res.json({ ok: true, time: Date.now() });
});

// Demo scoring endpoint: accepts multipart/form-data
// fields: audio (file), text (string)
app.post('/score', upload.single('audio'), async (req, res) => {
  try {
    const text = req.body.text || '';
    const filePath = req.file ? req.file.path : null;

    // Demo scoring: produce a pseudo score using text length and file size
    let base = 85;
    try {
      const size = filePath ? fs.statSync(filePath).size : 0;
      base = 80 + Math.min(20, Math.floor((size / 4096))); // 4KB -> +1 分，最多 +20
    } catch (e) {}
    const clamp = (n) => Math.max(60, Math.min(100, n));
    const score = clamp(base);

    const result = {
      score,
      comment: score > 90 ? '太棒了！发音很标准！' : '不错哦，多练习会更好！',
      asr: '',
      text
    };

    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'score_failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`AI score demo server listening on http://127.0.0.1:${PORT}`);
});

