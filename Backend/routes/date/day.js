const express = require("express");
const router = express.Router();
const { find, read } = require("../../controllers/date/day.js");

// find spec
router.get("/:id", read);
router.get("/", find);

module.exports = router;
