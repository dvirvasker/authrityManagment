const Day = require("../../models/date/day");

exports.find = (req, res) => {
    Day.find((err, day) => {
    if (err) res.send(err);
    res.json(day);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Day.findById(req.params.id, (err, day) => {
    if (err) res.send(err);
    res.json(day);
  });
};

exports.read = async (req, res) => {
    Day.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
