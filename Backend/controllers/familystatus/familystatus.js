const FamilyStatus = require("../../models/familystatus/familystatus");

exports.find = (req, res) => {
    FamilyStatus.find((err, familystatus) => {
    if (err) res.send(err);
    res.json(familystatus);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    FamilyFtatus.findById(req.params.id, (err, familystatus) => {
    if (err) res.send(err);
    res.json(familystatus);
  });
};

exports.read = async (req, res) => {
    FamilyStatus.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
