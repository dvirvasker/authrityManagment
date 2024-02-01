const express = require("express");
const router = express.Router();
const {
  create,
  find,
  read,
  update,
  remove,
  findbyPikod,
  findbyHoliya,
  findbyHoliyaAprroved,
  updateStatusById,
  findbypersonalnumber,
  findUrgent,

  findbyStatus,
  findbyPikodAndStatus,
  findbyHoliyaAprrovedAndStatus,

  getCountByStatus,
  getCountByStatusToday,

  getCountEvgHoursDate,

  getTop7ClassReport,

  getAllReportsDateRangeApproved,
  getCountByStatusDateRangeCount,

  getCountByStatusPikod,
  getCountByStatusTodayPikod,

  getCountByStatusGofMeshleh,
  getCountByStatusTodayGofMeshleh,

  getAllZadikNotFinished,
} = require("../../controllers/reports/report.js");

// find spec
router.put("/report/remove/:id", remove);
router.get("/report/:id", read);
router.post("/report", create);

router.post("/report/update/:id", update);
router.post("/statusUpdate/:id", updateStatusById);

router.get("/report", find);
router.get("/report/byStatus/:status", findbyStatus);
router.get("/report/personalnumber/:id", findbypersonalnumber);

router.get("/report/pikod/:id", findbyPikod);
router.get("/report/urgent/:id", findUrgent);
router.get(
  "/report/pikod/findbyPikodAndStatus/:id/:status",
  findbyPikodAndStatus
);

router.get("/report/holi/:id", findbyHoliya);
router.get("/report/holi/aprroved/:id", findbyHoliyaAprroved); //get the ones that were approved (status >= 50 && status <=100)
router.get(
  "/report/holi/aprroved/byStatus/:id/:status",
  findbyHoliyaAprrovedAndStatus
); //get the ones that were approved (status >= 50 && status <=100)

router.get("/report/holi/approved/:id", findbyHoliyaAprroved);

//! for the home page squres
router.get("/report/dashboardData/CountByStatus/all", getCountByStatus);
router.post(
  "/report/dashboardData/CountByStatus/Date/Today/all",
  getCountByStatusToday
);

router.get(
  "/report/dashboardData/CountByStatus/pikod/:id",
  getCountByStatusPikod
);
router.post(
  "/report/dashboardData/CountByStatus/Date/Today/pikod/:id",
  getCountByStatusTodayPikod
);

router.get(
  "/report/dashboardData/CountByStatus/gofMeshaleh/:id",
  getCountByStatusGofMeshleh
);
router.post(
  "/report/dashboardData/CountByStatus/Date/Today/gofMeshaleh/:id",
  getCountByStatusTodayGofMeshleh
);

//! dashboard data
router.post(
  "/report/dashboardData/Date/range/getAllReportsDateRangeApproved",
  getAllReportsDateRangeApproved
);
router.post(
  "/report/dashboardData/CountByStatus/Date/range/all",
  getCountByStatusDateRangeCount
);

router.get("/report/dashboardData/CountByhour/all", getCountEvgHoursDate);
router.post(
  "/report/dashboardData/CountByhour/Date/range/all",
  getCountEvgHoursDate
);
router.post(
  "/report/dashboardData/CountByClassReport/Date/range/pie",
  getTop7ClassReport
);

router.get("/report/forms/getAllZadikNotFinished", getAllZadikNotFinished);
// router.get("/report/holi/CountByStatus/pikod/:id", getCountByStatusPikod);
// router.get("/report/holi/CountByStatus/gofMeshaleh/:id", getCountByStatusGofMeshaleh);
// router.get("/report/holi/CountByStatus/misgarot/all", getCountByStatusMisgarot);
// router.get("/report/holi/CountByStatus/matcali/all", getCountByStatusMatcali);

module.exports = router;
