const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: { type: [String], default: [] },
  link: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
