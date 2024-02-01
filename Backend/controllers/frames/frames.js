const { default: mongoose } = require("mongoose");
const Frame = require("../../models/frames/frames.model");

exports.find = (req, res) => {
  Frame.find((err, frame) => {
    if (err) res.send(err);
    res.json(frame);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
  Frame.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const name = req.body.name;

  const frame = new Frame({
    name,
  });
  frame.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};

exports.update = (req, res) => {
  // console.log(req.params.id);
  // console.log(req.body);
  Frame.findById(req.params.id).then((request) => {
    request.name = req.body.name;

    request.save((err, data) => {
      if (err) {
        return res.status(400).json({
          error: err,
        });
      }
      res.json(data);
    });
  });
};

exports.remove = (req, res) => {
  Frame.findByIdAndDelete(req.params.id)
    .then((frame) => res.json(frame))
    .catch((err) => res.status(400).json("Error: " + err));
};
