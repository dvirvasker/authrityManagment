const express = require("express");
const router = express.Router();
const {
  create,
  find,
  read,
  update,
  remove,
  findbypersonalnumber,
  findWithoutCollectionId,
  getWithoutCollectionId,
} = require("../../controllers/halal/halal.js");

// find spec
router.get("/getAllHalals", getWithoutCollectionId);
router.put("/remove/:id", remove);
router.get("/findHalal/:id", findWithoutCollectionId);
router.post("/add", create);
router.post("/update/:id", update);
router.get("/personalnumber/:id", findbypersonalnumber);
router.get("/:id", read);
router.get("/", find);

module.exports = router;
