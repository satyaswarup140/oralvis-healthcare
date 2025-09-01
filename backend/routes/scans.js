const express = require("express");
const router = express.Router();
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const streamifier = require("streamifier");
const { run, all } = require("../database");
const { requireAuth } = require("../middleware/authMiddleware");

// cloudinary config (from .env)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// multer in-memory storage
const upload = multer({ storage: multer.memoryStorage() });

// POST /scans/upload  (Technician only)
router.post(
  "/upload",
  requireAuth(["Technician"]),
  upload.single("image"),
  async (req, res) => {
    try {
      const { patientName, patientId, scanType, region } = req.body;
      if (!req.file) return res.status(400).json({ message: "Image file is required" });
      if (!patientName || !patientId) return res.status(400).json({ message: "Patient fields required" });

      // upload to cloudinary via stream
      const imageUrl = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "oralvis-scans" },
          (err, result) => (err ? reject(err) : resolve(result.secure_url))
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      const uploadDate = new Date().toISOString();
      await run(
        `INSERT INTO scans (patientName, patientId, scanType, region, imageUrl, uploadDate)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [patientName, patientId, scanType || "", region || "", imageUrl, uploadDate]
      );

      res.status(201).json({ message: "Uploaded", imageUrl });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Upload failed" });
    }
  }
);

// GET /scans  (Dentist only)
router.get("/", requireAuth(["Dentist"]), async (_req, res) => {
  try {
    const scans = await all(`SELECT * FROM scans ORDER BY datetime(uploadDate) DESC`);
    res.json(scans);
  } catch (e) {
    res.status(500).json({ message: "Could not fetch scans" });
  }
});

module.exports = router;
