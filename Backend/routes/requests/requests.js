const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  getAllRequestID,
  getRequestFullData,
  getRequestFullDataID,
  getRequestFullDataByFrame,
  getRequestFullDataByPikod,
  getDashboardData,
  getDashboardDataGraph,
  getRequestFullDataByStatus,
  getRequestFullDataByStatusByFrame,
} = require("../../controllers/requests/requests");

//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.post("/getDashboardData", getDashboardData);
router.post("/getDashboardDataGraph", getDashboardDataGraph);
router.post("/getAllRequestID", getAllRequestID);
router.post("/getRequestFullData", getRequestFullData);

router.post(
  "/getRequestFullDataByStatusByFrame/:frame",
  getRequestFullDataByStatusByFrame
);
router.post("/getRequestFullDataByStatus", getRequestFullDataByStatus);

router.post("/getRequestFullDataByFrame/:id", getRequestFullDataByFrame);
router.post("/getRequestFullDataByPikod/:id", getRequestFullDataByPikod);
router.post("/getRequestFullDataID/:id", getRequestFullDataID);
router.get("/find", find);
router.get("/find/:id", findById);

module.exports = router;
