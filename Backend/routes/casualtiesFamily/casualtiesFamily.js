const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  // findbyCasualtiesPersonalnumber,
  findbySoldiersKeva,
  findByCasualtiesID,
  getCasualtiesFamilyTableV,
} = require("../../controllers/casualtiesFamily/casualtiesFamily");

// find spec tipul
router.get("/", find);
router.get("/:id", findById);
//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

// router.get(
//   "/findByCasualtiesPersonalnumber/:id",
//   findbyCasualtiesPersonalnumber
// );
router.get("/findByCasualtiesID/:id", findByCasualtiesID);
router.get("/findBySoldiersKeva/:id", findbySoldiersKeva);
router.post("/getCasualtiesFamilyTableV", getCasualtiesFamilyTableV);

module.exports = router;
