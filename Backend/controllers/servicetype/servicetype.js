const ServiceType = require("../../models/servicetype/servicetype");

exports.find = (req, res) => {
    ServiceType.find((err, servicetype) => {
    if (err) res.send(err);
    res.json(servicetype);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    ServiceType.findById(req.params.id, (err, servicetype) => {
    if (err) res.send(err);
    res.json(servicetype);
  });
};

exports.read = async (req, res) => {
    ServiceType.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
