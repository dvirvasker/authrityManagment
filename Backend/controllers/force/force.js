const Force = require("../../models/force/force");

exports.find = (req, res) => {
    Force.find((err, force) => {
    if (err) res.send(err);
    res.json(force);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Force.findById(req.params.id, (err, force) => {
    if (err) res.send(err);
    res.json(force);
  });
};

exports.read = async (req, res) => {
    Force.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
