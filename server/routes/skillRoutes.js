const express = require("express");
const Skill = require("../models/skill");

const router = express.Router();

/* =====================================================
   ADD SKILL  (CREATE)
===================================================== */
router.post("/add", async (req, res) => {
    try {
        // 🔍 DEBUG: check what frontend is sending
        console.log("Skill data received:", req.body);

        const { title, category, description } = req.body;

        // basic validation
        if (!title || !category || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const skill = new Skill({
            title,
            category,
            description
        });

        await skill.save();

        res.json({ message: "Skill saved successfully" });

    } catch (error) {
        console.log("Error saving skill:", error);
        res.status(500).json({ message: "Server error" });
    }
});

/* =====================================================
   GET ALL SKILLS  (READ)
===================================================== */
router.get("/", async (req, res) => {
    try {
        const skills = await Skill.find();
        res.json(skills);
    } catch (error) {
        res.status(500).json({ message: "Error fetching skills" });
    }
});

/* =====================================================
   UPDATE SKILL
===================================================== */
router.put("/:id", async (req, res) => {
    try {
        await Skill.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "Skill updated" });
    } catch (error) {
        res.status(500).json({ message: "Error updating skill" });
    }
});

/* =====================================================
   DELETE SKILL
===================================================== */
router.delete("/:id", async (req, res) => {
    try {
        await Skill.findByIdAndDelete(req.params.id);
        res.json({ message: "Skill deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting skill" });
    }
});

module.exports = router;
