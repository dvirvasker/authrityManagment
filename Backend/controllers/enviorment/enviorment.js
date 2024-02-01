const Enviorment = require("../../models/enviorment/enviorment.model");
const router = require("express").Router();

exports.findEnviormentByIdG = (req, res) => {
  console.log(req.params.id);
  Enviorment.findById(req.params.id)
    .then((request) => {
      console.log(request);
      res.json(request);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findAll = (req, res) => {
  Enviorment.find()
    .sort({ index: 1 })
    .then((enviorments) => res.json(enviorments))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.createEnviorment = (req, res) => {
  // console.log(req.body);
  const name = req.body.name;
  // const index = req.body.index;

  const enviorment = new Enviorment({ name });
  enviorment.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};
exports.updateEnviorment = (req, res) => {
  // const index = req.body.index;
  // console.log(req.body);
  Enviorment.findById(req.params.id)
    .then((request) => {
      request.name = req.body.name;
      // request.index = req.body.index;
      request
        .save()
        .then(() => res.json(`Ploga updated!`))
        .catch((err) => res.status(400).json("Error: " + err));
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.removeEnviorment = (req, res) => {
  Enviorment.findByIdAndDelete(req.params.id)
    .then((enviorments) => res.json(enviorments))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findEnviormentByIdP = (req, res) => {
  Enviorment.findById(req.body.id)
    .then((request) => {
      console.log(request);
      res.json(request);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

// exports.updateOgda = (req, res) => {
//   Pikod.updateOne({ _id: req.body[0] }, { ogda: req.body[1] })
//     .then((orders) => res.json(orders))
//     .catch((err) => res.status(400).json("Error: " + err));
//   // console.log(req.body);
// };
