const express = require("express");
const {
  getLeads,
  createLead,
  updateLead,
  deleteLead,
} = require("../controllers/leadController");

const router = express.Router();

router.route("/").get(getLeads).post(createLead);
router.route("/:id").patch(updateLead).delete(deleteLead);

module.exports = router;
