const { default: mongoose } = require("mongoose");
const Profession = require("../../models/professions/professions.model");

//TODO - add to the find function a aggregation that will populate the frameId with the frame name and the stages with the stages names
exports.find = (req, res) => {
  Profession.find((err, profession) => {
    if (err) res.send(err);
    res.json(profession);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
  Profession.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const name = req.body.name;
  const number = req.body.number;
  const frameId = req.body.frameId;
  const stages = req.body.stages;

  const profession = new Profession({
    name,
    number,
    frameId,
    stages,
  });
  profession.save((err, data) => {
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
  Profession.findById(req.params.id).then((request) => {
    request.name = req.body.name;
    request.number = req.body.number;
    request.frameId = req.body.frameId;
    request.stages = req.body.stages;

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
  Profession.findByIdAndDelete(req.params.id)
    .then((profession) => res.json(profession))
    .catch((err) => res.status(400).json("Error: " + err));
};
