const mongoose = require("mongoose");
const slugify = require("slugify");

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

projectSchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
});

module.exports = mongoose.model("Project", projectSchema);
