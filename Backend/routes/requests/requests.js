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
  getDashboardData,
  getDashboardDataGraph,
} = require("../../controllers/requests/requests");

//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.post("/getDashboardData", getDashboardData);
router.post("/getDashboardDataGraph", getDashboardDataGraph);
router.get("/getAllRequestID", getAllRequestID);
router.get("/getRequestFullData", getRequestFullData);
router.get("/getRequestFullDataByFrame/:id", getRequestFullDataByFrame);
router.get("/getRequestFullDataID/:id", getRequestFullDataID);
router.get("/find", find);
router.get("/find/:id", findById);

module.exports = router;
