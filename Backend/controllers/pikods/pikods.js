const { default: mongoose } = require("mongoose");
const Pikod = require("../../models/pikods/pikods.model");

exports.find = (req, res) => {
  Pikod.find((err, Pikod) => {
    if (err) res.send(err);
    res.json(Pikod);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
  Pikod.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const name = req.body.name;

  const Pikod = new Pikod({
    name,
  });
  Pikod.save((err, data) => {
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
    .then((Pikod) => res.json(Pikod))
    .catch((err) => res.status(400).json("Error: " + err));
};
