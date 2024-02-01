const Unit = require("../../models/units/unit");

exports.find = (req, res) => {
    Unit.find((err, unit) => {
    if (err) res.send(err);
    res.json(unit);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Unit.findById(req.params.id, (err, unit) => {
    if (err) res.send(err);
    res.json(unit);
  });
};

exports.read = async (req, res) => {
    Unit.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
