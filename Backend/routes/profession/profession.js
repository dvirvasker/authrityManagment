const express = require("express");
const router = express.Router();
const {
  find,
  read,
} = require("../../controllers/profession/profession.js");
// find spec
router.get("/:id", read);
router.get("/", find);

module.exports = router;
