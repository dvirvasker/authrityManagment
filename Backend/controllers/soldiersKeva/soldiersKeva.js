const SoldiersKeva = require("../../models/soldiersKeva/soldiersKeva.model");

exports.find = (req, res) => {
  SoldiersKeva.find((err, report) => {
    if (err) res.send(err);
    res.json(report);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
  SoldiersKeva.findById(req.params.id, (err, report) => {
    if (err) res.send(err);
    res.json(report);
  });
};

exports.findWithoutCollectionID = (req, res) => {
  const kevaID = [mongoose.Types.ObjectId(req.params.id)];

  const piple = [
    {
      $match: {
        _id: { $in: kevaID },
      },
    },
    {
      $addFields: {
        rank_id: {
          $cond: {
            if: {
              $eq: ["$rank", ""],
            },
            then: "",
            else: {
              $toObjectId: "$rank",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "ranks",
        localField: "rank_id",
        foreignField: "_id",
        as: "rankD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        pikod_id: {
          $cond: {
            if: {
              $eq: ["$pikod", ""],
            },
            then: "",
            else: {
              $toObjectId: "$pikod",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "pikods",
        localField: "pikod_id",
        foreignField: "_id",
        as: "pikodD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        unit_id: {
          $cond: {
            if: {
              $eq: ["$unit", ""],
            },
            then: "",
            else: {
              $toObjectId: "$unit",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "units",
        localField: "unit_id",
        foreignField: "_id",
        as: "unitD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        pikod_kashak_id: {
          $cond: {
            if: {
              $eq: ["$pikod_kashak", ""],
            },
            then: "",
            else: {
              $toObjectId: "$pikod_kashak",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "pikodkashaks",
        localField: "pikod_kashak_id",
        foreignField: "_id",
        as: "pikod_kashakD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },

  ];
  // console.log("cf");

  SoldiersKeva.aggregate(piple)
    .then((cf) => {
      // console.log("cf");
      // console.log(cf);
      res.json(cf);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getWithoutCollectionId = (req, res) => {
  const piple = [
    {
      $addFields: {
        rank_id: {
          $cond: {
            if: {
              $eq: ["$rank", ""],
            },
            then: "",
            else: {
              $toObjectId: "$rank",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "ranks",
        localField: "rank_id",
        foreignField: "_id",
        as: "rankD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        pikod_id: {
          $cond: {
            if: {
              $eq: ["$pikod", ""],
            },
            then: "",
            else: {
              $toObjectId: "$pikod",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "pikods",
        localField: "pikod_id",
        foreignField: "_id",
        as: "pikodD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        unit_id: {
          $cond: {
            if: {
              $eq: ["$unit", ""],
            },
            then: "",
            else: {
              $toObjectId: "$unit",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "units",
        localField: "unit_id",
        foreignField: "_id",
        as: "unitD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        pikod_kashak_id: {
          $cond: {
            if: {
              $eq: ["$pikod_kashak", ""],
            },
            then: "",
            else: {
              $toObjectId: "$pikod_kashak",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "pikodkashaks",
        localField: "pikod_kashak_id",
        foreignField: "_id",
        as: "pikod_kashakD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },

  ];
  // console.log("cf");

  SoldiersKeva.aggregate(piple)
    .then((cf) => {
      // console.log("cf");
      // console.log(cf);
      res.json(cf);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const personalnumber = req.body.personalnumber;

  const rank = req.body.rank;

  const firstName = req.body.firstName;
  const lastName = req.body.lastName;

  const phoneNumber = req.body.phoneNumber;

  const pikod = req.body.pikod;
  const unit = req.body.unit;
  const pikod_kashak = req.body.pikod_kashak;

  // const ogda = req.body.ogda;
  // const hativa = req.body.hativa;
  // const gdod = req.body.gdod;

  // const shar = req.body.shar;

  const report = new SoldiersKeva({
    personalnumber,

    rank,

    firstName,
    lastName,

    phoneNumber,

    pikod,
    unit,
    pikod_kashak,

    // ogda,
    // hativa,
    // gdod,

    // shar,
  });
  report.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};

exports.update = (req, res) => {
  console.log(req.params.id);
  console.log(req.body);
  SoldiersKeva.findById(req.params.id).then((request) => {
    request.personalnumber = req.body.personalnumber;

    request.rank = req.body.rank;

    request.firstName = req.body.firstName;
    request.lastName = req.body.lastName;

    request.phoneNumber = req.body.phoneNumber;

    request.pikod = req.body.pikod;
    // request.ogda = req.body.ogda;
    // request.hativa = req.body.hativa;
    // request.gdod = req.body.gdod;
    request.unit = req.body.unit;
    request.pikod_kashak = req.body.pikod_kashak;

    // request.shar = req.body.shar;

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
  SoldiersKeva.findByIdAndDelete(req.params.id)
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbyPersonalnumber = (req, res) => {
  SoldiersKeva.find({ personalnumber: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};
