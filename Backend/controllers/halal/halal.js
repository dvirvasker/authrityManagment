const { default: mongoose } = require("mongoose");
const Halal = require("../../models/halal/halal");

exports.find = (req, res) => {
  Halal.find((err, halal) => {
    if (err) res.send(err);
    res.json(halal);
  }).sort({ createdAt: -1 });
};

exports.findWithoutCollectionId = (req, res) => {
  const halalID = [mongoose.Types.ObjectId(req.params.id)];

  const piple = [
    {
      $match: {
        _id: { $in: halalID },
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

  ];
  Halal.aggregate(piple)
    .then((cf) => {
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
  ];
  // console.log("cf");

  Halal.aggregate(piple)
    .then((cf) => {
      // console.log("cf");
      // console.log(cf);
      res.json(cf);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findById = (req, res) => {
  Halal.findById(req.params.id, (err, halal) => {
    if (err) res.send(err);
    res.json(halal);
  });
};

exports.read = async (req, res) => {
  Halal.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const personalnumber = req.body.personalnumber;
  const rank = req.body.rank;
  const name = req.body.name;
  const lastname = req.body.lastname;

  const idnum = req.body.idnum;
  const country_born = req.body.country_born;
  const family_status = req.body.family_status;
  const number_case_perants = req.body.number_case_perants;
  const number_case_widower = req.body.number_case_widower;
  const pikod = req.body.pikod;
  const unit = req.body.unit;
  // const ogda = req.body.ogda;
  // const hativa = req.body.hativa;
  // const gdod = req.body.gdod;
  const pikod_kashak = req.body.pikod_kashak;
  // const ogda_kashak = req.body.ogda_kashak;
  // const hativa_kashak = req.body.hativa_kashak;
  // const gdod_kashak = req.body.gdod_kashak;
  const force = req.body.force;
  const type_service = req.body.type_service;
  const military_profession = req.body.military_profession;
  const type_minority = req.body.type_minority;
  const what_happend = req.body.what_happend;
  const Description_death = req.body.Description_death;
  const place_death = req.body.place_death;
  const cemetery = req.body.cemetery;
  const cemeteryArea = req.body.cemeteryArea;
  const plot = req.body.plot;
  const row = req.body.row;
  const grave = req.body.grave;

  const familiar = req.body.familiar;
  const bereavement = req.body.bereavement;

  const date_born = req.body.date_born;
  const date_death = req.body.date_death;
  const day_death_heb = req.body.day_death_heb;
  const month_death_heb = req.body.month_death_heb;
  const year_death_heb = req.body.year_death_heb;

  const note = req.body.note;

  const halal = new Halal({
    personalnumber,
    rank,
    name,
    lastname,

    idnum,
    date_born,
    country_born,
    family_status,
    number_case_perants,
    number_case_widower,
    familiar,
    pikod,
    unit,
    // ogda,
    // hativa,
    // gdod,
    pikod_kashak,
    // ogda_kashak,
    // hativa_kashak,
    // gdod_kashak,
    force,
    type_service,
    military_profession,
    type_minority,
    bereavement,
    date_death,
    day_death_heb,
    month_death_heb,
    year_death_heb,
    what_happend,
    Description_death,
    place_death,
    cemetery,
    cemeteryArea,
    plot,
    row,
    grave,
    note,
  });
  halal.save((err, data) => {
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
  Halal.findById(req.params.id).then((request) => {
    request.personalnumber = req.body.personalnumber;
    request.idnum = req.body.idnum;
    request.rank = req.body.rank;
    request.name = req.body.name;
    request.lastname = req.body.lastname;
    request.country_born = req.body.country_born;
    request.family_status = req.body.family_status;
    request.number_case_perants = req.body.number_case_perants;
    request.number_case_widower = req.body.number_case_widower;

    request.pikod = req.body.pikod;
    request.unit = req.body.unit;
    // request.ogda = req.body.ogda;
    // request.hativa = req.body.hativa;
    // request.gdod = req.body.gdod;

    request.pikod_kashak = req.body.pikod_kashak;
    // request.ogda_kashak = req.body.ogda_kashak;
    // request.hativa_kashak = req.body.hativa_kashak;
    // request.gdod_kashak = req.body.gdod_kashak;

    request.force = req.body.force;
    request.type_service = req.body.type_service;
    request.military_profession = req.body.military_profession;
    request.type_minority = req.body.type_minority;
    request.what_happend = req.body.what_happend;
    request.Description_death = req.body.Description_death;
    request.place_death = req.body.place_death;
    request.cemetery = req.body.cemetery;
    request.cemeteryArea = req.body.cemeteryArea;
    request.plot = req.body.plot;
    request.row = req.body.row;
    request.grave = req.body.grave;

    request.familiar = req.body.familiar;
    request.bereavement = req.body.bereavement;

    request.date_born = req.body.date_born;

    request.date_death = req.body.date_death;

    request.day_death_heb = req.body.day_death_heb;
    request.month_death_heb = req.body.month_death_heb;
    request.year_death_heb = req.body.year_death_heb;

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
  Halal.findByIdAndDelete(req.params.id)
    .then((halal) => res.json(halal))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbypersonalnumber = (req, res) => {
  Halal.find({ personalnumber: req.params.id })
    .then((halal) => res.json(halal))
    .catch((err) => res.status(400).json("Error: " + err));
};
