const Month = require("../../models/date/month");

exports.find = (req, res) => {
    Month.find((err, month) => {
    if (err) res.send(err);
    res.json(month);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    Month.findById(req.params.id, (err, month) => {
    if (err) res.send(err);
    res.json(month);
  });
};

exports.read = async (req, res) => {
    Month.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
