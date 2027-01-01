const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "A project must have a name"],
  },
  image: String,
  techStack: [String],
  description: String,
  overview: String,
  problem: String,
  solution: String,
  myRole: String,
  liveUrl: String,
  githubUrl: String,
  slug: String,
});

module.exports = mongoose.model("Project", projectSchema);
