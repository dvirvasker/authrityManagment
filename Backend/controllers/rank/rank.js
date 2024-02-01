const Rank = require("../../models/rank/rank");

exports.find = (req, res) => {
    Rank.find((err, rank) => {
    if (err) res.send(err);
    res.json(rank);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Rank.findById(req.params.id, (err, rank) => {
    if (err) res.send(err);
    res.json(rank);
  });
};

exports.read = async (req, res) => {
    Rank.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
