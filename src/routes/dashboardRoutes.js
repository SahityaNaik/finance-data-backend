import express from "express";
import {
  getSummary,
  getCategoryBreakdown,
  getRecentRecords,
  getMonthlyTrends,
} from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/summary", protect, allowRoles("admin", "analyst"), getSummary);

router.get(
  "/categories",
  protect,
  allowRoles("admin", "analyst"),
  getCategoryBreakdown,
);

router.get(
  "/recent",
  protect,
  allowRoles("admin", "analyst"),
  getRecentRecords,
);

router.get(
  "/trends",
  protect,
  allowRoles("admin", "analyst"),
  getMonthlyTrends,
);

export default router;
