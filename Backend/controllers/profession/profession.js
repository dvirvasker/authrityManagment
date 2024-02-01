const Profession = require("../../models/profession/profession");

exports.find = (req, res) => {
    Profession.find((err, profession) => {
    if (err) res.send(err);
    res.json(profession);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Profession.findById(req.params.id, (err, profession) => {
    if (err) res.send(err);
    res.json(profession);
  });
};

exports.read = async (req, res) => {
    Profession.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
