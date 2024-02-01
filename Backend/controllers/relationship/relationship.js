const Relationship = require("../../models/relationship/relationship");

exports.find = (req, res) => {
    Relationship.find((err, relationship) => {
    if (err) res.send(err);
    res.json(relationship);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Relationship.findById(req.params.id, (err, relationship) => {
    if (err) res.send(err);
    res.json(relationship);
  });
};

exports.read = async (req, res) => {
    Relationship.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
