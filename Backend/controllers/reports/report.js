const Report = require("../../models/reports/reports");

exports.find = (req, res) => {
  Report.find((err, report) => {
    if (err) res.send(err);
    res.json(report);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
  Report.findById(req.params.id, (err, report) => {
    if (err) res.send(err);
    res.json(report);
  });
};

exports.findbyunitid = (req, res) => {
  Report.findbyunitid(req.params.id, (err, report) => {
    if (err) res.send(err);
    res.json(report);
  });
};

exports.read = async (req, res) => {
  Report.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const personalnumber = req.body.personalnumber;
  const urgent = req.body.urgent;

  const namecontact = req.body.namecontact;
  const numbercontact = req.body.numbercontact;

  const msd = req.body.msd;

  const body_requires = req.body.body_requires;
  const unit_requires = req.body.unit_requires;

  const classReport = req.body.classReport;
  const number_class = Number(req.body.number_class);

  const source_holi = req.body.source_holi;
  /* //? source_holi options:
      ? 1 -אגד טנא ארצי
      ? 2 - חטל
      ? 3 - רפט
      ? 4 -משא
      ? 5- תעשייה
  */

  const what_happend = req.body.what_happend;
  const type_happend = req.body.type_happend;
  const personal_protection = req.body.personal_protection;

  const amlah = req.body.amlah;
  const merhav_amlah = req.body.merhav_amlah;

  const zadik = req.body.zadik;

  const mikom = req.body.mikom;

  const date_need = Date.parse(req.body.date_need);

  const mail = req.body.mail;

  const alm = req.body.alm === "" ? null : req.body.alm;
  const pikod = req.body.pikod === "" ? null : req.body.pikod;
  const road = req.body.road === "" ? null : req.body.road;

  const status = Number(req.body.status);
  /* //? status options:
      ? 15 - חדש
      ? 25 - ממתין לאישור מכללות טנא
      ? 50 - אושר
      ? 75 - בתהליך
      ? 100 - הסתיים
      ? 888 - נדחה
      ? 5 - נדחה - לצורך תיקון
  */

  // const kshirot_tne = req.body.kshirot_tne === "" ? null : req.body.kshirot_tne;
  // const pirot_kshirot_tne = req.body.pirot_kshirot_tne;
  // const date_kshirot_tne = Date.parse(req.body.date_kshirot_tne);

  // const matcal_tne = req.body.matcal_tne === "" ? null : req.body.matcal_tne;
  // const pirot_matcal_tne = req.body.pirot_matcal_tne;
  // const date_matcal_tne = Date.parse(req.body.date_matcal_tne);

  // //! MYIDF
  // const date_arrival = Date.parse(req.body.date_arrival);
  // const date_start = Date.parse(req.body.date_start);
  // const date_end = Date.parse(req.body.date_end);
  // const date_return = Date.parse(req.body.date_return);
  // const holi_group = req.body.holi_group;
  // const note = req.body.note;

  const report = new Report({
    personalnumber,
    urgent,

    namecontact,
    numbercontact,

    msd,

    body_requires,
    unit_requires,

    classReport,
    number_class,

    source_holi,

    what_happend,
    type_happend,
    personal_protection,

    amlah,
    merhav_amlah,

    zadik,

    mikom,

    date_need,

    mail,

    alm,
    pikod,
    road,

    status,

    // kshirot_tne,
    // pirot_kshirot_tne,
    // date_kshirot_tne,

    // matcal_tne,
    // pirot_matcal_tne,
    // date_matcal_tne,

    // date_arrival,
    // date_start,
    // date_end,
    // date_return,
    // holi_group,
    // note,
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
  Report.findById(req.params.id).then((request) => {
    request.personalnumber = req.body.personalnumber;
    request.urgent = req.body.urgent;

    request.namecontact = req.body.namecontact;
    request.numbercontact = req.body.numbercontact;

    request.msd = req.body.msd;

    request.body_requires = req.body.body_requires;
    request.unit_requires = req.body.unit_requires;

    request.classReport = req.body.classReport;
    request.number_class = Number(req.body.number_class);

    request.source_holi = req.body.source_holi;
    /* //? source_holi options:
          ? 1 -אגד טנא ארצי
          ? 2 - חטל
          ? 3 - רפט
          ? 4 -משא
          ? 5- תעשייה
      */

    request.what_happend = req.body.what_happend;
    request.type_happend = req.body.type_happend;
    request.personal_protection = req.body.personal_protection;

    request.amlah = req.body.amlah;
    request.merhav_amlah = req.body.merhav_amlah;

    request.zadik = req.body.zadik;

    request.mikom = req.body.mikom;

    request.date_need = Date.parse(req.body.date_need);

    request.mail = req.body.mail;

    request.alm = req.body.alm;
    request.pikod = req.body.pikod;
    request.road = req.body.road;

    request.status = Number(req.body.status);
    /* //? status options:
          ? 15 - חדש
          ? 25 - ממתין לאישור מכללות טנא
          ? 50 - אושר
          ? 75 - בתהליך
          ? 100 - הסתיים
          ? 888 - נדחה
          ? 5 - נדחה - לצורך תיקון
      */

    request.kshirot_tne = Number(req.body.kshirot_tne);
    request.pirot_kshirot_tne = req.body.pirot_kshirot_tne;
    request.date_kshirot_tne =
      req.body.date_kshirot_tne === null
        ? null
        : Date.parse(req.body.date_kshirot_tne);

    request.matcal_tne = Number(req.body.matcal_tne);
    request.pirot_matcal_tne = req.body.pirot_matcal_tne;
    request.date_matcal_tne =
      req.body.date_matcal_tne === null
        ? null
        : Date.parse(req.body.date_matcal_tne);

    //! MYIDF

    request.date_sechauled =
      req.body.date_sechauled === null
        ? null
        : Date.parse(req.body.date_sechauled);

    request.date_arrival =
      req.body.date_arrival === null ? null : Date.parse(req.body.date_arrival);
    request.date_start =
      req.body.date_start === null ? null : Date.parse(req.body.date_start);
    request.date_end =
      req.body.date_end === null ? null : Date.parse(req.body.date_end);
    request.date_return =
      req.body.date_return === null ? null : Date.parse(req.body.date_return);
    request.holi_group = req.body.holi_group;
    request.note = req.body.note;
    request.responsible_fram = req.body.responsible_fram;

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
  Report.findByIdAndDelete(req.params.id)
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findUrgent = (req, res) => {
  Report.find({ urgent: req.params.urgent })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbyPikod = (req, res) => {
  Report.find({ body_requires: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbypersonalnumber = (req, res) => {
  Report.find({ personalnumber: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbyHoliya = (req, res) => {
  Report.find({ source_holi: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbyHoliyaAprroved = (req, res) => {
  Report.find({ source_holi: req.params.id, status: { $gte: 50, $lte: 100 } })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.updateStatusById = (req, res) => {
  Report.findById(req.params.id)
    .then((request) => {
      request.status = Number(req.body.status);

      request
        .save()
        .then(() => res.json("InspectionRequest status updated!"))
        .catch((err) => {
          res.status(400).json("Error: " + err);
        });
    })
    .catch((err) => res.status(400).json("Error: " + err));
  console.groupEnd();
};

const dataCompare = (date1String, date2String) => {
  const date1 = new Date(date1String);
  const date2 = new Date(date2String);

  // (YYYY-MM-DD)
  if (date1.getTime() < date2.getTime()) {
    // date1 is lesser than date2
    return 1;
  }
  if (date1.getTime() > date2.getTime()) {
    // date1 is greater than date2
    return 2;
  }
  return 0;
  // both are equal
};

exports.getCountByStatusDateRangeCount = (req, res) => {
  const fromdate = new Date(req.body.fromDate);
  const enddate = new Date(req.body.endDate);

  // ? ------------------------Squers Dashboard info (without hours)-------------------------
  let newRequest = 0;

  let aprrovedKshirotTne = 0;
  let aprrovedMatcalTne = 0;

  let inProsses = 0;
  let isFinished = 0;

  let regected = 0;
  let needToBeFixed = 0;
  // ? ----------------------------------------------------------------------------------------

  // ! ---------------------------------------Grahps Data--------------------------------------

  let sourceHoliData = {
    masha: 0,
    rapat: 0,
    hatal: 0,
    agad: 0,
    industry: 0,
    mekatnar: 0,
    bhd20: 0,
  };

  //* data ex:
  /*
 let sourceHoliDataApproved = [
    {
      date: "2023-11-06",
     data:{ masha: 0,
      rapat: 0,
      hatal: 0,
      agad: 0,
      industry: 0,}
    },
  ];
  }
  */
  let sourceHoliDataApproved = [{}];

  // ! ----------------------------------------------------------------------------------------

  Report.find({ createdAt: { $gte: fromdate, $lte: enddate } })
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (r.status === 15) {
            newRequest += 1;
          } else if (r.status === 25) {
            aprrovedKshirotTne += 1;
          } else if (r.status === 50) {
            aprrovedMatcalTne += 1;
          } else if (r.status === 75) {
            inProsses += 1;
          } else if (r.status === 100 || r.status === 999) {
            isFinished += 1;
          } else if (r.status === 888) {
            regected += 1;
          } else if (r.status === 5) {
            needToBeFixed += 1;
          }
          //! ---------------------------------------
          if (r.source_holi === "1") {
            sourceHoliData.agad += 1;
          } else if (r.source_holi === "2") {
            sourceHoliData.hatal += 1;
          } else if (r.source_holi === "3") {
            sourceHoliData.rapat += 1;
          } else if (r.source_holi === "4") {
            sourceHoliData.masha += 1;
          } else if (r.source_holi === "5") {
            sourceHoliData.industry += 1;
          } else if (r.source_holi === "6") {
            sourceHoliData.mekatnar += 1;
          } else if (r.source_holi === "7") {
            sourceHoliData.bhd20 += 1;
          }

          //! ---------------------------------------

          //! ---------------------------------------
        });
      }
    )
    .then(() =>
      res.json({
        newRequest,
        aprrovedKshirotTne,
        aprrovedMatcalTne,
        inProsses,
        isFinished,
        regected,
        needToBeFixed,
        sourceHoliData,
      })
    )

    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getAllReportsDateRangeApproved = (req, res) => {
  let fromdate = new Date(req.body.fromDate);
  let enddate = new Date(req.body.endDate);
  const dateArray = [];
  const reports = [];
  Report.find({
    createdAt: { $gte: fromdate, $lte: enddate },
    status: 50,
  })
    .then((request) => {
      request.map((r) => {
        reports.push(r);

        if (!dateArray.includes(r.createdAt.toISOString().split("T")[0])) {
          dateArray.push(r.createdAt.toISOString().split("T")[0]);
        }
      });
    })
    .then(() =>
      res.json({
        reports,
        dateArray,
      })
    )

    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getTop7ClassReport = (req, res) => {
  let fromdate = new Date(req.body.fromDate);
  let enddate = new Date(req.body.endDate);
  const classReportArrayName = [];
  const classReportArray = [];

  const topReport = [];
  Report.find({
    createdAt: { $gte: fromdate, $lte: enddate },
  })
    .then((request) => {
      // console.log(request);
      request.map((r) => {
        if (!classReportArrayName.includes(r.classReport)) {
          classReportArrayName.push(r.classReport);
          classReportArray.push({ id: r.classReport, count: 1 });
        } else {
          classReportArray[
            classReportArrayName.indexOf(r.classReport)
          ].count += 1;
        }
      });
      // console.log(classReportArrayName);
      // console.log(classReportArray);
      console.log(Math.min(classReportArray.length, 7));
      classReportArray.sort((a, b) => a.count - b.count);
      const lengthLoop = Math.min(classReportArray.length, 7);
      for (let index = 0; index < lengthLoop; index++) {
        // console.log(index);
        topReport.push(classReportArray.pop());
        // console.log(classReportArray);
      }
      // console.log(topReport);
    })
    .then(() =>
      res.json({
        topReport,
      })
    )

    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getCountEvgHours = (req, res) => {
  let gethour = 0;

  let sumhour = 0;
  let sumhourmatcal = 0;

  let count = 0;
  let countmatcal = 0;

  let evghours = 0;
  let evghoursmatcal = 0;

  Report.find({ status: { $gte: 25, $lte: 50 } })
    .then((request) => {
      request.map((r) => {
        if (r.status === 25) {
          gethour =
            (r.date_kshirot_tne.getTime() - r.createdAt.getTime()) /
            (1000 * 60 * 60);
          sumhour = sumhour + gethour;
          count += 1;
        } else if (r.status === 50) {
          gethour =
            (r.date_matcal_tne.getTime() - r.createdAt.getTime()) /
            (1000 * 60 * 60);
          sumhourmatcal = sumhourmatcal + gethour;
          countmatcal += 1;
        }
      });
      evghours = sumhour / count;
      evghours = parseFloat(evghours.toFixed(3));
      evghoursmatcal = sumhourmatcal / countmatcal;
      evghoursmatcal = parseFloat(evghoursmatcal.toFixed(3));
    })
    .then(() =>
      res.json({
        evghours,
        evghoursmatcal,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getCountEvgHoursDate = (req, res) => {
  const fromdate = new Date(req.body.fromDate);
  const enddate = new Date(req.body.endDate);

  let gethour = 0;

  let sumhour = 0;
  let sumhourmatcal = 0;

  let count = 0;
  let countmatcal = 0;

  let evghours = 0;
  let evghoursmatcal = 0;

  Report.find({ createdAt: { $gte: fromdate, $lte: enddate } })
    .then((request) => {
      request.map((r) => {
        if (r.status === 25) {
          gethour =
            (r.date_kshirot_tne.getTime() - r.createdAt.getTime()) /
            (1000 * 60 * 60);
          sumhour = sumhour + gethour;
          count += 1;
        } else if (r.status === 50) {
          gethour =
            (r.date_matcal_tne.getTime() - r.createdAt.getTime()) /
            (1000 * 60 * 60);
          sumhourmatcal = sumhourmatcal + gethour;
          countmatcal += 1;
        }
      });
      evghours = sumhour / count;
      evghours = parseFloat(evghours.toFixed(3));
      evghoursmatcal = sumhourmatcal / countmatcal;
      evghoursmatcal = parseFloat(evghoursmatcal.toFixed(3));
    })
    .then(() =>
      res.json({
        evghours,
        evghoursmatcal,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};

//! ------------------------For user types 0 2-----------------------------------
exports.getCountByStatus = (req, res) => {
  let newRequest = 0;

  let aprrovedKshirotTne = 0;
  let aprrovedMatcalTne = 0;

  let inProsses = 0;
  let isFinished = 0;

  let regected = 0;
  let needToBeFixed = 0;

  Report.find()
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (r.status === 15) {
            newRequest += 1;
          } else if (r.status === 25) {
            aprrovedKshirotTne += 1;
          } else if (r.status === 50) {
            aprrovedMatcalTne += 1;
          } else if (r.status === 75) {
            inProsses += 1;
          } else if (r.status === 100 || r.status === 999) {
            isFinished += 1;
          } else if (r.status === 888) {
            regected += 1;
          } else if (r.status === 5) {
            needToBeFixed += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequest,
        aprrovedKshirotTne,
        aprrovedMatcalTne,
        inProsses,
        isFinished,
        regected,
        needToBeFixed,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getCountByStatusToday = (req, res) => {
  const date = req.body.dateData;

  let newRequestToday = 0;

  let aprrovedKshirotTneToday = 0;
  let aprrovedMatcalTneToday = 0;

  let inProssesToday = 0;
  let isFinishedToday = 0;

  let regectedToday = 0;
  let needToBeFixedToday = 0;

  Report.find()
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (
            r.status === 15 &&
            r.createdAt.toISOString().split("T")[0] === date
          ) {
            newRequestToday += 1;
          } else if (
            r.status === 25 &&
            r.date_kshirot_tne !== null &&
            r.date_kshirot_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedKshirotTneToday += 1;
          } else if (
            r.status === 50 &&
            r.date_matcal_tne !== null &&
            r.date_matcal_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedMatcalTneToday += 1;
          } else if (
            r.status === 888 &&
            ((r.date_kshirot_tne !== null &&
              r.date_kshirot_tne.toISOString().split("T")[0] === date) ||
              (r.date_matcal_tne !== null &&
                r.date_matcal_tne.toISOString().split("T")[0] === date))
          ) {
            regectedToday += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequestToday,
        aprrovedKshirotTneToday,
        aprrovedMatcalTneToday,
        inProssesToday,
        isFinishedToday,
        regectedToday,
        needToBeFixedToday,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};
//! -----------------------------------------------------------

//! ------------------------For user types 1 -----------------------------------
exports.getCountByStatusPikod = (req, res) => {
  let newRequest = 0;

  let aprrovedKshirotTne = 0;
  let aprrovedMatcalTne = 0;

  let inProsses = 0;
  let isFinished = 0;

  let regected = 0;
  let needToBeFixed = 0;

  Report.find({ body_requires: req.params.id })
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (r.status === 15) {
            newRequest += 1;
          } else if (r.status === 25) {
            aprrovedKshirotTne += 1;
          } else if (r.status === 50) {
            aprrovedMatcalTne += 1;
          } else if (r.status === 75) {
            inProsses += 1;
          } else if (r.status === 100 || r.status === 999) {
            isFinished += 1;
          } else if (r.status === 888) {
            regected += 1;
          } else if (r.status === 5) {
            needToBeFixed += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequest,
        aprrovedKshirotTne,
        aprrovedMatcalTne,
        inProsses,
        isFinished,
        regected,
        needToBeFixed,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getCountByStatusTodayPikod = (req, res) => {
  const date = req.body.dateData;

  let newRequestToday = 0;

  let aprrovedKshirotTneToday = 0;
  let aprrovedMatcalTneToday = 0;

  let inProssesToday = 0;
  let isFinishedToday = 0;

  let regectedToday = 0;
  let needToBeFixedToday = 0;

  Report.find({ body_requires: req.params.id })
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (
            r.status === 15 &&
            r.createdAt.toISOString().split("T")[0] === date
          ) {
            newRequestToday += 1;
          } else if (
            r.status === 25 &&
            r.date_kshirot_tne !== null &&
            r.date_kshirot_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedKshirotTneToday += 1;
          } else if (
            r.status === 50 &&
            r.date_matcal_tne !== null &&
            r.date_matcal_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedMatcalTneToday += 1;
          } else if (
            r.status === 888 &&
            ((r.date_kshirot_tne !== null &&
              r.date_kshirot_tne.toISOString().split("T")[0] === date) ||
              (r.date_matcal_tne !== null &&
                r.date_matcal_tne.toISOString().split("T")[0] === date))
          ) {
            regectedToday += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequestToday,
        aprrovedKshirotTneToday,
        aprrovedMatcalTneToday,
        inProssesToday,
        isFinishedToday,
        regectedToday,
        needToBeFixedToday,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};
//! -----------------------------------------------------------

//! ------------------------For user types 3 -----------------------------------
exports.getCountByStatusGofMeshleh = (req, res) => {
  let newRequest = 0;

  let aprrovedKshirotTne = 0;
  let aprrovedMatcalTne = 0;

  let inProsses = 0;
  let isFinished = 0;

  let regected = 0;
  let needToBeFixed = 0;

  Report.find({ source_holi: req.params.id })
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (r.status === 15) {
            newRequest += 1;
          } else if (r.status === 25) {
            aprrovedKshirotTne += 1;
          } else if (r.status === 50) {
            aprrovedMatcalTne += 1;
          } else if (r.status === 75) {
            inProsses += 1;
          } else if (r.status === 100 || r.status === 999) {
            isFinished += 1;
          } else if (r.status === 888) {
            regected += 1;
          } else if (r.status === 5) {
            needToBeFixed += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequest,
        aprrovedKshirotTne,
        aprrovedMatcalTne,
        inProsses,
        isFinished,
        regected,
        needToBeFixed,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.getCountByStatusTodayGofMeshleh = (req, res) => {
  const date = req.body.dateData;

  let newRequestToday = 0;

  let aprrovedKshirotTneToday = 0;
  let aprrovedMatcalTneToday = 0;

  let inProssesToday = 0;
  let isFinishedToday = 0;

  let regectedToday = 0;
  let needToBeFixedToday = 0;

  Report.find({ source_holi: req.params.id })
    .then((request) =>
      //  res.json(request)
      {
        request.map((r) => {
          if (
            r.status === 15 &&
            r.createdAt.toISOString().split("T")[0] === date
          ) {
            newRequestToday += 1;
          } else if (
            r.status === 25 &&
            r.date_kshirot_tne !== null &&
            r.date_kshirot_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedKshirotTneToday += 1;
          } else if (
            r.status === 50 &&
            r.date_matcal_tne !== null &&
            r.date_matcal_tne.toISOString().split("T")[0] === date
          ) {
            aprrovedMatcalTneToday += 1;
          } else if (
            r.status === 888 &&
            ((r.date_kshirot_tne !== null &&
              r.date_kshirot_tne.toISOString().split("T")[0] === date) ||
              (r.date_matcal_tne !== null &&
                r.date_matcal_tne.toISOString().split("T")[0] === date))
          ) {
            regectedToday += 1;
          }
          // else if (hozla.status === 125) {
          //   archive += 1;
          // }
        });
        // console.log(`received: ${received}`);
        // console.log(`inprint: ${inprint}`);
        // console.log(`ended: ${ended}`);
        // console.log(`readyForTakeIn: ${readyForTakeIn}`);
        // console.log(`archive: ${archive}`);
      }
    )
    .then(() =>
      res.json({
        newRequestToday,
        aprrovedKshirotTneToday,
        aprrovedMatcalTneToday,
        inProssesToday,
        isFinishedToday,
        regectedToday,
        needToBeFixedToday,
      })
    )
    .catch((err) => res.status(400).json("Error: " + err));
};
//! -----------------------------------------------------------

exports.findbyStatus = (req, res) => {
  // console.log(req.params.status);
  // console.log(req.params);
  if (Number(req.params.status) === 50) {
    // console.log("in the status if ");
    Report.find({
      status: { $gte: 50, $lte: 75 },
    })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  } else {
    // console.log("in the status else ");
    Report.find({ status: req.params.status })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  }
};

exports.findbyPikodAndStatus = (req, res) => {
  if (Number(req.params.status) === 50) {
    Report.find({
      body_requires: req.params.id,
      status: { $gte: 50, $lte: 75 },
    })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  } else {
    Report.find({ body_requires: req.params.id, status: req.params.status })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  }
};

exports.findbyHoliyaAprrovedAndStatus = (req, res) => {
  if (Number(req.params.status) === 50) {
    Report.find({
      source_holi: req.params.id,
      status: { $gte: 50, $lte: 75 },
    })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  } else {
    Report.find({ source_holi: req.params.id, status: req.params.status })
      .then((report) => res.json(report))
      .catch((err) => res.status(400).json("Error: " + err));
  }
};

exports.getAllZadikNotFinished = (req, res) => {
  Report.find({
    status: { $gte: 5, $lte: 75 },
  })
    .select({ zadik: 1 })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};
