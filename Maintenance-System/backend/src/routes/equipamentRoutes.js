import express from "express";

const router = express.Router();

import equipamentController from "../controllers/equipamentController.js";
import { requireAuth } from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

router.post("/", requireAuth, upload.single("photo"), equipamentController.createEquipament);

router.get("/", requireAuth, equipamentController.getAll);

router.get("/:id", requireAuth, equipamentController.getId);

router.put("/:id", requireAuth, upload.single("photo"), equipamentController.updateEquipament);

router.delete("/:id", requireAuth, equipamentController.deleteEquipament);

export default router;