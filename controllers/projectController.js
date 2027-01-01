const Project = require("../models/projectModel");

exports.getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.find();

    res.status(200).json({
      status: "successful",
      projects,
    });
  } catch (err) {
    console.log(err.message);
  }
};

exports.getProject = async (req, res, next) => {
  try {
    const project = await Project.findById({ _id: req.params.id });

    res.status(200).json({
      status: "successful",
      project,
    });
  } catch (err) {
    console.log(err.message);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const {
      name,
      image,
      techStack,
      description,
      overview,
      problem,
      solution,
      myRole,
      liveUrl,
      githubUrl,
    } = req.body;

    const project = await Project.create({
      name,
      image,
      techStack,
      description,
      overview,
      problem,
      solution,
      myRole,
      liveUrl,
      githubUrl,
    });

    res.status(201).json({ status: "successful", project });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

exports.updateProject = async (req, res, next) => {
  const newProject = await Project.findByIdAndUpdate(req.params.id, req.body);

  res.status(200).json({
    status: "successful",
    project: newProject,
  });
};
