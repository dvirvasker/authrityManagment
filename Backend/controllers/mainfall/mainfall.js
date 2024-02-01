const MainFall = require("../../models/mainfall/mainfall");

exports.find = (req, res) => {
    MainFall.find((err, mainfall) => {
    if (err) res.send(err);
    res.json(mainfall);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
    MainFall.findById(req.params.id, (err, mainfall) => {
    if (err) res.send(err);
    res.json(mainfall);
  });
};

exports.read = async (req, res) => {
    MainFall.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
