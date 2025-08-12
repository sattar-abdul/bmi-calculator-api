// bmiController.js
const { calcBMI, categorizeBMI } = require("../utils/bmiUtils");
const store = require("../data/store");

exports.calculateBMI = (req, res) => {
  const { name, height, weight } = req.body;

  // Input Validation
  if (!name || typeof name !== "string") {
    return res
      .status(400)
      .json({ error: "Name is required and must be a string" });
  }
  if (typeof height !== "number" || height <= 0 || typeof weight !== "number" || weight <= 0) {
    return res.status(400).json({ error: "Valid Height and weight must be provided" });
}


  // Calculate bmi and category
  const bmi = calcBMI(weight, height);
  const category = categorizeBMI(bmi);

  // Store data
  store.users.push({ name, bmi, category });
  store.totalBMI += bmi;
  store.categories[category]++;

  res.json({ name, bmi: parseFloat(bmi.toFixed(2)), category });
};
