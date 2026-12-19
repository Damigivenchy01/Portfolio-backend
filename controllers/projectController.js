const Project = require("../models/projectModel");

exports.getAllProjects = async (req, res, next) => {
  try {
    const project = await Project.find();

    res.status(200).json({
      status: "successful",
      projects,
    });
  } catch (err) {
    console.log(err.message);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const project = await Project.create({
      name: req.body.name,
    });

    res.status(200).json({
      status: "successful",
      project,
    });
  } catch (err) {
    console.log(err.message);
  }
};
