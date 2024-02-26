const { default: mongoose } = require("mongoose");
const Pikod = require("../../models/units/pikod.js");

exports.find = (req, res) => {
  Pikod.find((err, pikod) => {
    if (err) res.send(err);
    res.json(pikod);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
    Pikod.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const name = req.body.name;

  const pikod = new Pikod({
    name,
  });
  pikod.save((err, data) => {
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
  Pikod.findById(req.params.id).then((request) => {
    request.name = req.body.name;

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
    Pikod.findByIdAndDelete(req.params.id)
    .then((pikod) => res.json(pikod))
    .catch((err) => res.status(400).json("Error: " + err));
};
