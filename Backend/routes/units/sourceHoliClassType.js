const express = require("express");
const router = express.Router();

const {
  findAll,
  findSourceHoliClassTypeByIdG,
  createSourceHoliClassType,
  updateSourceHoliClassType,
  removeSourceHoliClassType,
  findSourceHoliClassTypeByIdP,
  // updateOgda,
} = require("../../controllers/units/sourceHoliClassType");

// find spec tipul
router.get("/", findAll);
router.get("/sourceHoliClassType/:id", findSourceHoliClassTypeByIdG);
//add pikod
router.post("/sourceHoliClassType/add", createSourceHoliClassType); /**/
//update pikod
router.put("/sourceHoliClassType/update/:id", updateSourceHoliClassType);
//delete pikod
router.delete("/sourceHoliClassType/remove/:id", removeSourceHoliClassType);

router.post(
  "/sourceHoliClassType/sourceHoliClassTypeById",
  findSourceHoliClassTypeByIdP
);

// router.post("/pikod/updateOgda", updateOgda);

module.exports = router;
