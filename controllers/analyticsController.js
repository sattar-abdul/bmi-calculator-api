// analyticsController.js
const store = require("../data/store");

exports.getAnalytics = (req, res) => {
  const totalUsers = store.users.length;
  const averageBMI = totalUsers > 0 ? store.totalBMI / totalUsers : 0;

  res.json({
    totalUsers,
    averageBMI: parseFloat(averageBMI.toFixed(2)),
    categoryDistribution: store.categories,
  });
};
