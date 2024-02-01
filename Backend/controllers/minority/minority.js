const Minority = require("../../models/minority/minority");

exports.find = (req, res) => {
    Minority.find((err, minority) => {
    if (err) res.send(err);
    res.json(minority);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Minority.findById(req.params.id, (err, minority) => {
    if (err) res.send(err);
    res.json(minority);
  });
};

exports.read = async (req, res) => {
    Minority.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
