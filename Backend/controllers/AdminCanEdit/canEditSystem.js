const { default: mongoose } = require("mongoose");
const CanEditSystem = require("../../models/AdminCanEdit/canEditSystem.model");

exports.find = (req, res) => {
  CanEditSystem.find((err, stage) => {
    if (err) res.send(err);
    res.json(stage);
  });
};

exports.findById = async (req, res) => {
  CanEditSystem.findById("CanEditSystem")
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const canAddRequest = req.body.canAddRequest;

  const systemCanEdit = new CanEditSystem({
    canAddRequest,
  });
  CanEditSystem.save((err, data) => {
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
  CanEditSystem.findById("CanEditSystem").then((request) => {
    request.canAddRequest = req.body.canAddRequest;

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
  CanEditSystem.findByIdAndDelete(req.params.id)
    .then((stage) => res.json(stage))
    .catch((err) => res.status(400).json("Error: " + err));
};
