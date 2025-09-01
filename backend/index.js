require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const cloudinary = require("cloudinary").v2;

const app = express();

// ===== Cloudinary config =====
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ===== Middlewares =====
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static (only if you decide to store temp uploads locally before Cloudinary)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== Routes =====
app.get("/", (_req, res) =>
  res.json({ ok: true, service: "OralVis API", cloudinary: "connected" })
);

app.use("/auth", require("./routes/auth"));
app.use("/scans", require("./routes/scans"));

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ API running on http://localhost:${PORT}`)
);
