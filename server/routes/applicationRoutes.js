const express = require("express");
const Application = require("../models/Application");

const router = express.Router();

/* ===== APPLY FOR SKILL ===== */
router.post("/apply", async (req, res) => {
    const { userId, skillId } = req.body;

    const application = new Application({
        user: userId,
        skill: skillId
    });

    await application.save();
    res.json({ message: "Application submitted" });
});

/* ===== VIEW APPLICATIONS ===== */
router.get("/", async (req, res) => {
    const applications = await Application.find()
        .populate("user")
        .populate("skill");

    res.json(applications);
});

module.exports = router;
