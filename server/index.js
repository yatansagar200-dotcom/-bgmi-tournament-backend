import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import path from "path"
import { fileURLToPath } from "url"
import multer from "multer"

import adminRoutes from "./routes/adminRoutes.js"
import contestantRoutes from "./routes/contestantRoutes.js"
import tournamentRoutes from "./routes/tournamentRoutes.js"
import transactionRoutes from "./routes/transactionRoutes.js"
import Tournament from "./models/Tournament.js"

dotenv.config()

// __dirname setup for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// ✅ CORS setup (update with actual Vercel frontend URL after deploy)
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://bgmi-tournament-frontend.vercel.app"
  ],
  credentials: true
}));

// JSON middleware
app.use(express.json({ strict: false }))

// ================= MULTER CONFIG =================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "uploads"))
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)
    if (extname && mimetype) return cb(null, true)
    cb(new Error("Only image files are allowed!"))
  }
})

// serve uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// Serve React frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
  });
}

// make upload available to routes
app.use((req, res, next) => {
  req.upload = upload
  next()
})

// ================= ROUTES =================

app.use("/api/admin", adminRoutes)
app.use("/api/contestants", contestantRoutes)
app.use("/api/tournaments", tournamentRoutes)
app.use("/api/transactions", transactionRoutes)

// ================= TOURNAMENT STATUS LOGIC =================

const calculateTournamentStatus = (tournament) => {
  const now = new Date()
  if (!tournament.time) return "Upcoming"

  const [hours, minutes] = tournament.time.split(":")
  const tournamentDateTime = new Date(tournament.date)
  tournamentDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0)

  const liveEndTime = new Date(tournamentDateTime.getTime() + (2 * 60 * 60 * 1000))

  if (now < tournamentDateTime) return "Upcoming"
  else if (now >= tournamentDateTime && now < liveEndTime) return "Live"
  else return "Completed"
}

const autoUpdateTournamentStatuses = async () => {
  try {
    const tournaments = await Tournament.find({})
    for (const tournament of tournaments) {
      const newStatus = calculateTournamentStatus(tournament)
      if (tournament.status !== newStatus) {
        tournament.status = newStatus
        await tournament.save()
        console.log(`Updated: ${tournament.name} → ${newStatus}`)
      }
    }
  } catch (err) {
    console.error("Auto update error:", err.message)
  }
}

// ================= ROOT ROUTE =================

app.get("/", (req, res) => {
  res.json({
    message: "BGMI Backend Running 🚀",
    version: "2.0.0",
    status: "OK"
  })
})

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  })
})

// ================= DB + SERVER =================

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅")

    // run scheduler every 1 min
    autoUpdateTournamentStatuses()
    setInterval(autoUpdateTournamentStatuses, 60000)

    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    )
  })
  .catch(err => {
    console.error("MongoDB Connection Error:", err.message)
    process.exit(1)
  })

