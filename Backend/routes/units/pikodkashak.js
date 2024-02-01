const express = require("express");
const router = express.Router();
const { find, read } = require("../../controllers/units/pikodkashak.js");

// find spec
router.get("/:id", read);
router.get("/", find);

module.exports = router;
