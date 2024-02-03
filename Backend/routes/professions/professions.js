const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  getProfecionsFullData,
} = require("../../controllers/professions/professions");

//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.get("/find", find);
router.get("/find/:id", findById);
router.get("/fullData", getProfecionsFullData);

module.exports = router;
