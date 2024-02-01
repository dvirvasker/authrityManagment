const SourceHoliClassType = require("../../models/units/sourceHoliClassType.model");
const router = require("express").Router();

exports.findSourceHoliClassTypeByIdG = (req, res) => {
  console.log(req.params.id);
  SourceHoliClassType.findById(req.params.id)
    .then((request) => {
      console.log(request);
      res.json(request);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findAll = (req, res) => {
  SourceHoliClassType.find()
    .then((pikods) => res.json(pikods))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.createSourceHoliClassType = (req, res) => {
  // console.log(req.body);
  const name = req.body.name;
  // const source_holi = req.body.source_holi;
  // const index = req.body.index;

  const sourceHoliClassType = new SourceHoliClassType({ name });
  sourceHoliClassType.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};
exports.updateSourceHoliClassType = (req, res) => {
  // const index = req.body.index;
  // console.log(req.body);
  SourceHoliClassType.findById(req.params.id)
    .then((request) => {
      request.name = req.body.name;
      // request.index = req.body.index;
      // const source_holi = req.body.source_holi;
      request
        .save()
        .then(() => res.json(`Ploga updated!`))
        .catch((err) => res.status(400).json("Error: " + err));
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.removeSourceHoliClassType = (req, res) => {
  SourceHoliClassType.findByIdAndDelete(req.params.id)
    .then((pikods) => res.json(pikods))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findSourceHoliClassTypeByIdP = (req, res) => {
  SourceHoliClassType.findById(req.body.id)
    .then((request) => {
      console.log(request);
      res.json(request);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};
