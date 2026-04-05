import express from "express";
import { getUsers, updateUserByAdmin } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.route("/").get(protect, allowRoles("admin"), getUsers);

router.route("/:id").patch(protect, allowRoles("admin"), updateUserByAdmin);

export default router;
