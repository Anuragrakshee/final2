const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const router = express.Router();

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    // basic validation
    if (!name || !email || !password) {
        return res.json({ message: "All fields required" });
    }

    // save password directly (NO hashing)
    const user = new User({
        name,
        email,
        password
    });

    await user.save();

    res.json({ message: "User registered successfully" });
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.json({ message: "User not found" });
    }

    // direct password comparison
    if (password !== user.password) {
        return res.json({ message: "Wrong password" });
    }

    res.json({ message: "Login successful" });
});


module.exports = router;
