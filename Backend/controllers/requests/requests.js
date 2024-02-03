const { default: mongoose } = require("mongoose");
const Request = require("../../models/requests/requests.model");

//TODO - add aggregate function to get all requests with their stages, frames and professions....
exports.find = (req, res) => {
  Request.find((err, request) => {
    if (err) res.send(err);
    res.json(request);
  }).sort({ createdAt: -1 });
};

exports.getAllRequestID = async (req, res) => {
  Request.find({}, "requestID")
    .then((request) => {
      console.log(request);
      const requestIDs = request.map((r) => r.requestID);

      return res.json(requestIDs);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findById = async (req, res) => {
  Request.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const requestID = req.body.requestID;
  const fullName = req.body.fullName;
  const personalnumber = req.body.personalnumber;
  const medicalProfile = Number(req.body.medicalProfile);

  const gdodId = req.body.gdodId;
  const professionId = req.body.professionId;
  const stageId = req.body.stageId;

  const tasks = req.body.tasks;

  const recommandationFileId = req.body.recommandationFileId;
  const recommandation = req.body.recommandation;
  const signatureName = req.body.signatureName;
  const signatureRank = req.body.signatureRank;
  const signaturePersonalnumber = req.body.signaturePersonalnumber;

  const files = req.body.files;

  const standInCritia = req.body.standInCritia;
  const requiredTasks = req.body.requiredTasks;

  const note = req.body.note;

  const appointmentDate = req.body.appointmentDate;

  const donePracticalTest = req.body.donePracticalTest;
  const doneTheoreticTest = req.body.doneTheoreticTest;

  const status = req.body.status;

  const request = new Request({
    requestID,
    fullName,
    personalnumber,
    medicalProfile,

    gdodId,
    professionId,
    stageId,

    tasks,

    recommandationFileId,
    recommandation,
    signatureName,
    signatureRank,
    signaturePersonalnumber,

    files,

    standInCritia,

    requiredTasks,

    note,

    appointmentDate,

    donePracticalTest,
    doneTheoreticTest,

    status,
  });
  request.save((err, data) => {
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
  Request.findById(req.params.id).then((request) => {
    request.requestID = req.body.requestID;
    request.fullName = req.body.fullName;
    request.personalnumber = req.body.personalnumber;
    request.medicalProfile = Number(req.body.medicalProfile);

    request.gdodId = req.body.gdodId;
    request.professionId = req.body.professionId;
    request.stageId = req.body.stageId;

    request.tasks = req.body.tasks;

    request.recommandationFileId = req.body.recommandationFileId;
    request.recommandation = req.body.recommandation;
    request.signatureName = req.body.signatureName;
    request.signatureRank = req.body.signatureRank;
    request.signaturePersonalnumber = req.body.signaturePersonalnumber;

    request.files = req.body.files;

    request.standInCritia = req.body.standInCritia;

    request.requiredTasks = req.body.requiredTasks;

    request.note = req.body.note;

    request.appointmentDate = req.body.appointmentDate;

    request.donePracticalTest = req.body.donePracticalTest;
    request.doneTheoreticTest = req.body.doneTheoreticTest;

    request.status = req.body.status;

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
  Request.findByIdAndDelete(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};
