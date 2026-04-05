import express from "express";
import {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} from "../controllers/recordController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router
  .route("/")
  .post(protect, allowRoles("admin"), createRecord)
  .get(protect, allowRoles("admin", "analyst", "viewer"), getRecords);

router
  .route("/:id")
  .get(protect, allowRoles("admin", "analyst", "viewer"), getRecordById)
  .patch(protect, allowRoles("admin"), updateRecord)
  .delete(protect, allowRoles("admin"), deleteRecord);

export default router;
