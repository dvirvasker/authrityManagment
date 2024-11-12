const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
} = require("../../controllers/AdminCanEdit/canEditSystem");

//add pikod
// router.post("/add", create); /**/
//update pikod
router.put("/update", update);
//delete pikod
// router.delete("/remove/:id", remove);

// router.get("/find", find);
router.get("/findDefualt/", findById);

module.exports = router;
