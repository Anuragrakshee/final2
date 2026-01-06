// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// ================= APP INIT =================
const app = express();

// ================= MIDDLEWARE =================
app.use(cors());               // allow frontend to talk to backend
app.use(express.json());       // read JSON body

// ================= ROUTES =================
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/skills", require("./routes/skillRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));

// ================= DB CONNECTION =================
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// ================= START SERVER =================
app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});
