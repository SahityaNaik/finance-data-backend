import Record from "../models/Record.js";

// @desc Get summary (income, expense, balance)
// @route GET /api/dashboard/summary
// @access Private (Admin, Analyst)
export const getSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const stats = await Record.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] },
          },
          totalExpense: {
            $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] },
          },
        },
      },
    ]);

    const result = stats[0] || { totalIncome: 0, totalExpense: 0 };

    res.json({
      totalIncome: result.totalIncome,
      totalExpense: result.totalExpense,
      netBalance: result.totalIncome - result.totalExpense,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Category breakdown
// @route GET /api/dashboard/categories
// @access Private (Admin, Analyst)
export const getCategoryBreakdown = async (req, res) => {
  try {
    const userId = req.user._id;

    const breakdown = await Record.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    res.json(breakdown);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Recent activity
// @route GET /api/dashboard/recent
// @access Private (Admin, Analyst)
export const getRecentRecords = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(5);

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get monthly trends
// @route GET /api/dashboard/trends
// @access Private (Admin, Analyst)
export const getMonthlyTrends = async (req, res) => {
  try {
    const userId = req.user._id;

    const trends = await Record.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
          totalIncome: {
            $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] },
          },
          totalExpense: {
            $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
