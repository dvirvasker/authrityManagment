const { default: mongoose } = require("mongoose");
const Stage = require("../../models/stages/stages.model");

exports.find = (req, res) => {
  Stage.find((err, stage) => {
    if (err) res.send(err);
    res.json(stage);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
  Stage.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const name = req.body.name;
  const tasks = req.body.tasks;

  const stage = new Stage({
    name,
    tasks,
  });
  stage.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};

exports.update = (req, res) => {
  // console.log(req.params.id);
  // console.log(req.body);
  Stage.findById(req.params.id).then((request) => {
    request.name = req.body.name;
    request.tasks = req.body.tasks;

    request.save((err, data) => {
      if (err) {
        return res.status(400).json({
          error: err,
        });
      }
      res.json(data);
    });
  });
};

exports.remove = (req, res) => {
  Stage.findByIdAndDelete(req.params.id)
    .then((stage) => res.json(stage))
    .catch((err) => res.status(400).json("Error: " + err));
};
