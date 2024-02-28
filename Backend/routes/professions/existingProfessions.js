const express = require("express");
const router = express.Router();

const {
  find,
  findById,
} = require("../../controllers/professions/existingProfessions");


router.get("/find/:id", findById);
router.get("/fullData", find);

module.exports = router;
