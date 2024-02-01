const Cemetery = require("../../models/cemetery/cemetery");

exports.find = (req, res) => {
    Cemetery.find((err, cemetery) => {
    if (err) res.send(err);
    res.json(cemetery);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Cemetery.findById(req.params.id, (err, cemetery) => {
    if (err) res.send(err);
    res.json(cemetery);
  });
};

exports.read = async (req, res) => {
    Cemetery.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
