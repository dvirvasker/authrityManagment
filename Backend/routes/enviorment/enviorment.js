const express = require("express");
const router = express.Router();

const {
  findEnviormentByIdG,
  findAll,
  createEnviorment,
  updateEnviorment,
  removeEnviorment,
  findEnviormentByIdP,
  // updateOgda,
} = require("../../controllers/enviorment/enviorment");

// find spec tipul
router.get("/", findAll);
router.get("/:id", findEnviormentByIdG);
//add pikod
router.post("/add", createEnviorment); /**/
//update pikod
router.put("/update/:id", updateEnviorment);
//delete pikod
router.delete("/remove/:id", removeEnviorment);

router.post("/PikodById", findEnviormentByIdP);

// router.post("/pikod/updateOgda", updateOgda);

module.exports = router;
