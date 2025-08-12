// bmiRoutes.js
const express = require("express");
const router = express.Router();
const { calculateBMI } = require("../controllers/bmiController");

// POST /bmi - Calculate BMI
router.post("/", calculateBMI);

module.exports = router;
