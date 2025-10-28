const express = require('express');
const router = express.Router();

const Project = require('../models/Project');
const Contact = require('../models/Contact');

// GET profile/basic info (return static info about Akshay)
router.get('/profile', (req, res) => {
  res.json({
    name: "Akshay",
    title: "Web Developer",
    bio: "Passionate web developer building responsive and accessible full-stack apps.",
    skills: ["HTML","CSS","JavaScript","React.js","Node.js","Express.js","MongoDB","AWS"],
    internships: [
      { company: "SkillDzire", role: "Web Developer Intern" },
      { company: "AIMERS", role: "Artificial Intelligence Intern" },
      { company: "BlueStock", role: "Web Developer Intern" }
    ]
  });
});

// GET projects (if DB empty, return seeded projects)
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ date: -1 }).lean();
    if (!projects || projects.length === 0) {
      // default seed (so frontend has something even if DB is empty)
      const seed = [
        {
          title: "MGNREGA - Andhra Pradesh",
          description: "Full stack app to help illiterate users understand MGNREGA performance. Select a district & year to view total works, completed/ongoing works. Uses data.gov.in (MGNREGA) API to fetch data.",
          techStack: ["HTML","CSS","JavaScript","Node.js","Express.js","MongoDB","REST API"]
        },
        {
          title: "AI-image detection",
          description: "Detects whether an image is AI-generated or real to combat fake images and misinformation. Built using Python and image analysis libraries.",
          techStack: ["Python","Machine Learning","Image Processing"]
        },
        {
            title: "Object Detection",
            description: "this project will detect the Objects in front of the camera and will display a bounding box around it with the name of the Object and the percentage of accuracy.",
            techStack: ["Python","OpenCV","Machine Learning"]
        }
      ];
      return res.json(seed);
    }
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST contact
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.json({ success: true, message: "Message received. I'll get back to you soon." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
