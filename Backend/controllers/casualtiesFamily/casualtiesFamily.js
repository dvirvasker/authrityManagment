const CasualtiesFamily = require("../../models/casualtiesFamily/casualtiesFamily.model");
const mongoose = require("mongoose");

exports.find = (req, res) => {
  CasualtiesFamily.find((err, report) => {
    if (err) res.send(err);
    res.json(report);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
  CasualtiesFamily.findById(req.params.id, (err, report) => {
    if (err) res.send(err);
    res.json(report);
  });
};

exports.getCasualtiesFamilyTableV = (req, res) => {
  const array = req.body.map((val) => mongoose.Types.ObjectId(val));

  const piple = [
    {
      $match: {
        //? match is find
        _id: { $in: array },
      },
    },
    {
      $addFields: {
        relationship_id: {
          $cond: {
            if: { $eq: ["$relationship", ""] },
            then: "",
            else: {
              $toObjectId: "$relationship",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "relationships",
        localField: "relationship_id",
        foreignField: "_id",
        as: "relationshipD",
        pipeline: [
          {
            $limit: 1,
          },
        ],
      },
    },
    {
      $addFields: {
        kevaid: {
          $cond: {
            if: {
              $eq: ["$soldiersKeva", ""],
            },
            then: "",
            else: {
              $toObjectId: "$soldiersKeva",
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "soldierskevas",
        localField: "kevaid",
        foreignField: "_id",
        as: "keva",
      },
    },
    {
      $addFields: {
        casualtieid: {
          $toObjectId: "$casualties",
        },
      },
    },
    {
      $lookup: {
        from: "halals",
        localField: "casualtieid",
        foreignField: "_id",
        as: "halal",
        pipeline: [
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
              family_status_id: {
                $cond: {
                  if: {
                    $eq: ["$family_status", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$family_status",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "familystatuses",
              localField: "family_status_id",
              foreignField: "_id",
              as: "family_statusD",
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
              force_id: {
                $cond: {
                  if: {
                    $eq: ["$force", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$force",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "forces",
              localField: "force_id",
              foreignField: "_id",
              as: "forceD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              type_service_id: {
                $cond: {
                  if: {
                    $eq: ["$type_service", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$type_service",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "servicetypes",
              localField: "type_service_id",
              foreignField: "_id",
              as: "type_serviceD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              military_profession_id: {
                $cond: {
                  if: {
                    $eq: ["$military_profession", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$military_profession",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "professions",
              localField: "military_profession_id",
              foreignField: "_id",
              as: "military_professionD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              type_minority_id: {
                $cond: {
                  if: {
                    $eq: ["$type_minority", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$type_minority",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "minorities",
              localField: "type_minority_id",
              foreignField: "_id",
              as: "type_minorityD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              what_happend_id: {
                $cond: {
                  if: {
                    $eq: ["$what_happend", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$what_happend",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "mainfalls",
              localField: "what_happend_id",
              foreignField: "_id",
              as: "what_happendD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              cemetery_id: {
                $cond: {
                  if: {
                    $eq: ["$cemetery", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$cemetery",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "cemeteries",
              localField: "cemetery_id",
              foreignField: "_id",
              as: "cemeteryD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
                {
            $addFields: {
              day_death_heb_id: {
                $cond: {
                  if: {
                    $eq: ["$day_death_heb", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$day_death_heb",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "days",
              localField: "day_death_heb_id",
              foreignField: "_id",
              as: "day_death_hebD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              month_death_heb_id: {
                $cond: {
                  if: {
                    $eq: ["$month_death_heb", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$month_death_heb",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "months",
              localField: "month_death_heb_id",
              foreignField: "_id",
              as: "month_death_hebD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
          {
            $addFields: {
              year_death_heb_id: {
                $cond: {
                  if: {
                    $eq: ["$year_death_heb", ""],
                  },
                  then: "",
                  else: {
                    $toObjectId: "$year_death_heb",
                  },
                },
              },
            },
          },
          {
            $lookup: {
              from: "years",
              localField: "year_death_heb_id",
              foreignField: "_id",
              as: "year_death_hebD",
              pipeline: [
                {
                  $limit: 1,
                },
              ],
            },
          },
        ],
      },
    },
  ];
  CasualtiesFamily.aggregate(piple)
    .then((cf) => {
      // // console.log(chart);
      // const final = chart.map((val) =>
      // 	val.items.map((item) => {
      // 		// console.log(item);
      // 		return item;
      // 	})
      // ); //? disconcerting the item we grouped so we only get it as an a pure array
      // console.log(final);
      // res.json(final.flat(Infinity)); //? removing all unnecessary arrays from the original array
      res.json(cf); //? removing all unnecessary arrays from the original array
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const idNumber = req.body.idNumber;
  const soldiersKeva = req.body.soldiersKeva;
  const casualties = req.body.casualties;
  // const casualtiesPersonalnumber = req.body.casualtiesPersonalnumber;

  const relationship = req.body.relationship;

  const firstName = req.body.firstName;
  const lastName = req.body.lastName;

  const address = req.body.address;
  const city = req.body.city;

  const phoneNumber = req.body.phoneNumber;
  const phoneNumber2 = req.body.phoneNumber2;

  const letterReciver = req.body.letterReciver;
  const giftReciver = req.body.giftReciver;
  const visitWanted = req.body.visitWanted;
  const dead = req.body.dead;

  const note = req.body.note;

  const report = new CasualtiesFamily({
    idNumber,
    soldiersKeva,
    // casualtiesPersonalnumber,
    casualties,

    relationship,

    firstName,
    lastName,

    address,
    city,

    phoneNumber,
    phoneNumber2,

    letterReciver,
    giftReciver,
    visitWanted,
    dead,

    note,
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
  CasualtiesFamily.findById(req.params.id).then((request) => {
    request.idNumber = req.body.idNumber;
    request.soldiersKeva = req.body.soldiersKeva;
    // request.casualtiesPersonalnumber = req.body.casualtiesPersonalnumber;
    request.casualties = req.body.casualties;

    request.relationship = req.body.relationship;

    request.firstName = req.body.firstName;
    request.lastName = req.body.lastName;

    request.address = req.body.address;
    request.city = req.body.city;

    request.phoneNumber = req.body.phoneNumber;
    request.phoneNumber2 = req.body.phoneNumber2;

    request.letterReciver = req.body.letterReciver;
    request.giftReciver = req.body.giftReciver;
    request.visitWanted = req.body.visitWanted;
    request.dead = req.body.dead;

    request.note = req.body.note;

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
  CasualtiesFamily.findByIdAndDelete(req.params.id)
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

// exports.findbyCasualtiesPersonalnumber = (req, res) => {
//   CasualtiesFamily.find({ casualtiesPersonalnumber: req.params.id })
//     .then((report) => res.json(report))
//     .catch((err) => res.status(400).json("Error: " + err));
// };
exports.findByCasualtiesID = (req, res) => {
  CasualtiesFamily.find({ casualties: req.params.id })
    .then((report) => {
      console.log("===============================================");
      console.log(report);
      console.log("===============================================");
      return res.json(report);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbySoldiersKeva = (req, res) => {
  CasualtiesFamily.find({ soldiersKeva: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};
