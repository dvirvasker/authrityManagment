const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  findbyPersonalnumber,
  findWithoutCollectionID,
  getWithoutCollectionId,
} = require("../../controllers/soldiersKeva/soldiersKeva");

// find spec tipul
router.get("/findWithoutCollectionID/:id", findWithoutCollectionID);
router.get("/getWithoutCollectionId", getWithoutCollectionId);
//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.get("/findByPersonalnumber/:id", findbyPersonalnumber);
router.get("/", find);
router.get("/:id", findById);

module.exports = router;
