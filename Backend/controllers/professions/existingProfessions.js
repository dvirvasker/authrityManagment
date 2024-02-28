const { default: mongoose } = require("mongoose");
const ExistingProfession = require("../../models/professions/exisitingProfessions.model");

//TODO - add to the find function a aggregation that will populate the frameId with the frame name and the stages with the stages names
exports.find = (req, res) => {
    ExistingProfession.find((err, existingProfession) => {
    if (err) res.send(err);
    res.json(existingProfession);
  }).sort({ createdAt: -1 });
};

exports.findById = async (req, res) => {
    ExistingProfession.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};


// exports.create = (req, res) => {
//   const name = req.body.name;
//   const number = req.body.number;

//   const existingProfession = new ExistingProfession({
//     name,
//     number,
//   });
//   ExistingProfession.save((err, data) => {
//     if (err) {
//       return res.status(400).json({
//         error: err,
//       });
//     }
//     res.json(data);
//   });
// };

