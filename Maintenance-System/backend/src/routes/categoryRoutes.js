import express from "express";

const router = express.Router();

import categoryController from "../controllers/categoryController.js";
import { requireAuth, blockTechnicians } from "../middlewares/auth.js";

router.get("/", requireAuth, blockTechnicians, categoryController.getAll);

router.get("/:id", requireAuth, blockTechnicians, categoryController.getById);

router.post("/", requireAuth, blockTechnicians, categoryController.create);

router.put("/:id", requireAuth, blockTechnicians, categoryController.update);

router.delete("/:id", requireAuth, blockTechnicians, categoryController.deleteCategory);

export default router;