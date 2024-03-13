const { default: mongoose } = require("mongoose");
const Request = require("../../models/requests/requests.model");
const User = require("../../models/authentication/user.model");

//only for not army
const { getUnitTree } = require("../../on_run_req/getUnitTree");
//unit bank for the getbanks response
let Unit_bank = {};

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
      // console.log(request);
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

exports.getRequestFullData = (req, res) => {
  const piple = [
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getRequestFullDataID = (req, res) => {
  const array = [req.params.id];
  console.log(req.params);

  const piple = [
    {
      $match: {
        //? match is find
        personalnumberCreator: { $in: array },
      },
    },
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getRequestFullDataByFrame = (req, res) => {
  const frameId = req.params.id;

  const piple = [
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $unwind: "$professionId_n", // Unwind to get single documents for each profession
    },
    {
      $match: {
        "professionId_n.frameId": frameId, // Filter by frameId
      },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getRequestFullDataByPikod = async (req, res) => {
  //for the army
  // try{
  //   const Unit_bank = await fetch("http://the docker api ip here/api/get_banks")
  //   Unit_bank = res.data.Unit_bank
  // }
  // catch{
  //   console.log("problem with the api")
  // }
  //for the local
  // Unit_bank = await getUnitTree();

  //for both
  // let gdods = Unit_bank.Top[pikodId];
  
  const { gdods } = req.body;

  const piple = [
    {
      $match: {
        gdodId: {
          $in: gdods, // Checks if the gdodId of the request is present in the object
        },
      },
    },
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
  
};

exports.getRequestFullDataByStatusByFrame = (req, res) => {
  const array = req.body.status;
  const frameId = req.params.frame;

  const piple = [
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $unwind: "$professionId_n", // Unwind to get single documents for each profession
    },
    {
      $match: {
        "professionId_n.frameId": frameId, // Filter by frameId
      },
    },
    {
      $match: {
        //? match is find
        status: { $in: array },
      },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getRequestFullDataByStatus = (req, res) => {
  const array = req.body.status;
  // // console.log(array);
  // // console.log(req.body.status);
  const piple = [
    {
      $match: {
        //? match is find
        status: { $in: array },
      },
    },
    {
      $addFields: {
        stageId_id: {
          $cond: {
            if: {
              $eq: ["$stageId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$stageId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId_id",
        foreignField: "_id",
        as: "stageId_n",
      },
    },
    {
      $addFields: {
        professionId_id: {
          $cond: {
            if: {
              $eq: ["$professionId", ""],
            },
            then: "",
            else: {
              $toObjectId: "$professionId",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId_id",
        foreignField: "_id",
        as: "professionId_n",
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ];
  Request.aggregate(piple)
    .then((cf) => {
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getDashboardData = (req, res) => {
  // const pikodId = req.body.pikodId;
  // const ogdaId = req.body.ogdaId;
  // const hativaId =req.body.hativaId;
  const gdodId = req.body.gdodId; //array

  const status = req.body.status; //array

  const professionId = req.body.professionId; //string
  // console.log(gdodId);

  const todaysDate = new Date();
  // console.log(req.body);
  let pipeline = [];

  if (!(gdodId == undefined || gdodId.length === 0 || gdodId == "בחר")) {
    // console.log("Enterd to the gdodId filter");
    pipeline.push({
      $match: {
        gdodId: { $in: gdodId },
      },
    });
  }

  if (!(professionId == undefined || professionId == "")) {
    // console.log("Enterd to the professionId filter");
    pipeline.push({
      $match: {
        professionId: professionId,
      },
    });
  }

  if (!(status == undefined || status.length === 0)) {
    // console.log("Enterd to the status filter");
    pipeline.push({
      $match: {
        status: { $in: status },
      },
    });
  }

  //! --------------DATA AFTER ALL FILTERS----------------------
  // console.log("--------------DATA AFTER ALL FILTERS----------------------");
  pipeline.push(
    {
      $addFields: {
        // tempAllRequest: {
        //   $cond: {
        //     if: {
        //       $in: ["$status", ["50"]],
        //     },
        //     then: 1,
        //     else: 0,
        //   },
        // },
        tempAllCreatedRequestToday: {
          $cond: {
            if: {
              $eq: [
                {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdAt",
                  },
                }, // Convert date to string format
                {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: todaysDate,
                  },
                }, // Convert given date to string format
              ],
            },
            then: 1,
            else: 0,
          },
        },
        tempAllOpenRequest: {
          $cond: {
            if: {
              $in: ["$status", ["25", "50", "75"]],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus25: {
          $cond: {
            if: {
              $eq: ["$status", "25"],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus50: {
          $cond: {
            if: {
              $eq: ["$status", "50"],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus75: {
          $cond: {
            if: {
              $eq: ["$status", "75"],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus100: {
          $cond: {
            if: {
              $eq: ["$status", "100"],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus888: {
          $cond: {
            if: {
              $eq: ["$status", "888"],
            },
            then: 1,
            else: 0,
          },
        },
        tempStatus999: {
          $cond: {
            if: {
              $eq: ["$status", "999"],
            },
            then: 1,
            else: 0,
          },
        },
      },
    },
    {
      $group: {
        _id: null,
        numOfAllRequest: {
          $sum: 1,
        },
        numOfAllOpenRequest: {
          $sum: "$tempAllOpenRequest",
        },
        numOfAllCreatedRequestToday: {
          $sum: "$tempAllCreatedRequestToday",
        },
        numOfStatus25: {
          $sum: "$tempStatus25",
        },
        numOfStatus50: {
          $sum: "$tempStatus50",
        },
        numOfStatus75: {
          $sum: "$tempStatus75",
        },
        numOfStatus100: {
          $sum: "$tempStatus100",
        },
        numOfStatus888: {
          $sum: "$tempStatus888",
        },
        numOfStatus999: {
          $sum: "$tempStatus999",
        },
      },
    }
  );
  // console.log(pipeline);
  Request.aggregate(pipeline)
    .then((cf) => {
      // console.log(cf);
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getDashboardDataGraph = (req, res) => {
  // const pikodId = req.body.pikodId;
  // const ogdaId = req.body.ogdaId;
  // const hativaId =req.body.hativaId;
  const gdodId = req.body.gdodId; //array

  const status = req.body.status; //array

  const professionId = req.body.professionId; //string

  let pipeline = [];

  if (!(gdodId == undefined || gdodId.length === 0)) {
    // console.log("Enterd to the gdodId filter");
    pipeline.push({
      $match: {
        gdodId: { $in: gdodId },
      },
    });
  }

  if (!(professionId == undefined || professionId == "")) {
    // console.log("Enterd to the professionId filter");
    pipeline.push({
      $match: {
        professionId: professionId,
      },
    });
  }

  if (!(status == undefined || status.length === 0)) {
    // console.log("Enterd to the status filter");
    pipeline.push({
      $match: {
        status: { $in: status },
      },
    });
  }

  //! --------------DATA AFTER ALL FILTERS----------------------
  // console.log("--------------DATA AFTER ALL FILTERS----------------------");
  pipeline.push(
    {
      $addFields: {
        professionId: {
          $cond: {
            if: { $eq: ["$professionId", ""] },
            then: "",
            else: { $toObjectId: "$professionId" },
          },
        },
        stageId: {
          $cond: {
            if: { $eq: ["$stageId", ""] },
            then: "",
            else: { $toObjectId: "$stageId" },
          },
        },
      },
    },
    {
      $lookup: {
        from: "professions",
        localField: "professionId",
        foreignField: "_id",
        as: "professionData",
      },
    },
    {
      $lookup: {
        from: "stages",
        localField: "stageId",
        foreignField: "_id",
        as: "stageData",
      },
    },
    { $unwind: { path: "$professionData", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$stageData", preserveNullAndEmptyArrays: true } },
    {
      $group: {
        _id: { profession: "$professionId", stage: "$stageId" },
        professionCount: { $sum: 1 },
        professionName: { $first: "$professionData.name" },
        stageName: { $first: "$stageData.name" },
      },
    },
    {
      $group: {
        _id: "$_id.profession",
        stages: {
          $push: {
            stageID: "$_id.stage",
            stageName: "$stageName",
            stageCount: "$professionCount",
          },
        },
        professionName: { $first: "$professionName" },
        professionCount: { $sum: "$professionCount" },
      },
    },
    { $sort: { professionCount: -1 } },
    { $limit: 10 }
  );
  Request.aggregate(pipeline)
    .then((cf) => {
      // // console.log(cf);
      // // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// // console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  console.log(req.body);
  const requestID = req.body.requestID;
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const rank = req.body.rank;
  const fullNameCreator = req.body.fullNameCreator;
  const personalnumber = req.body.personalnumber;
  const personalnumberCreator = req.body.personalnumberCreator;
  const medicalProfile = Number(req.body.medicalProfile);

  const existingProfessionId = req.body.existingProfessionId;
  const existingStageId = req.body.existingStageId;
  const serviceType = req.body.existingServiceType;
  const declaration = req.body.declaration;
  const personalPhoneNumber = req.body.personalPhoneNumber;
  
  const gdodId = req.body.gdodId;
  const professionId = req.body.professionId;
  const stageId = req.body.stageId;

  const tasks = req.body.tasks;

  const recommandationFileId = req.body.recommandationFileId;
  const recommandation = req.body.recommandation;
  const signatureName = req.body.signatureName;
  const signatureRole = req.body.signatureRole;
  const signatureRank = req.body.signatureRank;
  const signaturePersonalnumber = req.body.signaturePersonalnumber;

  const files = req.body.files;

  const standInCritia = req.body.standInCritia;
  const requiredTasks = req.body.requiredTasks;

  const note = req.body.note;

  const appointmentDate = req.body.appointmentDate;

  const doneSafetyTest = req.body.doneSafetyTest;
  const donePracticalTest = req.body.donePracticalTest;
  const doneTheoreticTest = req.body.doneTheoreticTest;

  const status = req.body.status;
  const isQualified = req.body.isQualified;
  const request = new Request({
    requestID,
    firstName,
    lastName,
    rank,
    personalnumber,
    medicalProfile,
    personalnumberCreator,
    fullNameCreator,
    existingProfessionId,
    existingStageId,
    serviceType,
    declaration,
    personalPhoneNumber,

    gdodId,
    professionId,
    stageId,

    tasks,

    recommandationFileId,
    recommandation,
    signatureName,
    signatureRank,
    signaturePersonalnumber,
    signatureRole,

    files,

    standInCritia,

    requiredTasks,

    note,

    appointmentDate,

    doneSafetyTest,
    donePracticalTest,
    doneTheoreticTest,

    status,
    isQualified,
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
  // // console.log(req.params.id);
  // // console.log(req.body);
  Request.findById(req.params.id).then((request) => {
    request.requestID = req.body.requestID;
    request.firstName = req.body.firstName;
    request.lastName = req.body.lastName;
    request.rank = req.body.rank;
    request.declaration = req.body.declaration;

    request.existingProfessionId = req.body.existingProfessionId;
    request.existingStageId = req.body.existingStageId;
    request.serviceType = req.body.existingServiceType;
    request.personalnumberCreator = req.body.personalnumberCreator;
    request.personalPhoneNumber = req.body.personalPhoneNumber;
    request.fullNameCreator = req.body.fullNameCreator;
    request.personalnumber = req.body.personalnumber;
    request.medicalProfile = Number(req.body.medicalProfile);

    request.gdodId = req.body.gdodId;
    request.professionId = req.body.professionId;
    request.stageId = req.body.stageId;

    request.tasks = req.body.tasks;

    request.recommandationFileId = req.body.recommandationFileId;
    request.recommandation = req.body.recommandation;
    request.signatureName = req.body.signatureName;
    request.signatureRole = req.body.signatureRole;
    request.signatureRank = req.body.signatureRank;
    request.signaturePersonalnumber = req.body.signaturePersonalnumber;

    request.files = req.body.files;

    request.standInCritia = req.body.standInCritia;

    request.requiredTasks = req.body.requiredTasks;

    request.note = req.body.note;

    request.appointmentDate = req.body.appointmentDate;

    request.doneSafetyTest = req.body.doneSafetyTest;
    request.donePracticalTest = req.body.donePracticalTest;
    request.doneTheoreticTest = req.body.doneTheoreticTest;

    request.status = req.body.status;
    request.isQualified = req.body.isQualified;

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

//* help function for mail sending
exports.getUser1user2Mails = (professionId) => {
  return new Promise((resolve, reject) => {
    let array = [];
    // // console.log(array);
    // // console.log(req.body.status);
    const piple1 = [
      {
        $match: {
          professionId: professionId,
        },
      },
      {
        $addFields: {
          professionId_id: {
            $cond: {
              if: {
                $eq: ["$professionId", ""],
              },
              then: "",
              else: {
                $toObjectId: "$professionId",
              },
            },
          },
        },
      },
      {
        $lookup: {
          from: "professions",
          localField: "professionId_id",
          foreignField: "_id",
          as: "professionId_n",
        },
      },
      {
        $unwind: "$professionId_n", // Unwind to get single documents for each profession
      },

      {
        $lookup: {
          from: "users",
          localField: "professionId_n.frameId",
          foreignField: "frame",
          as: "userData_n",
        },
      },
      {
        $group: {
          _id: "frame users data by profession",
          professionID: {
            $first: "$professionId_n._id",
          },
          professionName: {
            $first: "$professionId_n.name",
          },
          frameID: {
            $first: "$professionId_n.frameId",
          },
          userData: {
            $first: "$userData_n",
          },
        },
      },
    ];
    const piple2 = [
      {
        $match: {
          admin: "2",
        },
      },
    ];
    Request.aggregate(piple1)
      .then((cf) => {
        console.log("help function cf:");
        console.log(cf);
        if (cf.length === 0) {
          array = [];
        } else {
          console.log("help function cf[0].userData:");
          console.log(cf[0].userData);
          array = cf[0].userData.map(
            (user) => `${user.personalnumber}@army.idf.il`
          );
        }
        return User.aggregate(piple2);
      })
      .then((c) => {
        const temp = c.map((user) => `${user.personalnumber}@army.idf.il`);
        const allMails = array.concat(temp);
        resolve(allMails); // Resolve the promise with the result
      })
      .catch((err) => reject(err)); // Reject the promise if an error occurs
  });
};
