const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  getAllRequestID,
} = require("../../controllers/requests/requests");

//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.get("/getAllRequestID", getAllRequestID);
router.get("/find", find);
router.get("/find/:id", findById);

module.exports = router;
