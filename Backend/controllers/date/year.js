const Year = require("../../models/date/year");

exports.find = (req, res) => {
    Year.find((err, year) => {
    if (err) res.send(err);
    res.json(year);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Year.findById(req.params.id, (err, year) => {
    if (err) res.send(err);
    res.json(year);
  });
};

exports.read = async (req, res) => {
    Year.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
