const PikodKashak = require("../../models/units/pikodkashak");

exports.find = (req, res) => {
    PikodKashak.find((err, pikodkashak) => {
    if (err) res.send(err);
    res.json(pikodkashak);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    PikodKashak.findById(req.params.id, (err, pikodkashak) => {
    if (err) res.send(err);
    res.json(pikodkashak);
  });
};

exports.read = async (req, res) => {
    PikodKashak.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
