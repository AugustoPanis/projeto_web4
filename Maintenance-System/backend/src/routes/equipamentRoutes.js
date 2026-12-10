import express from "express";

const router = express.Router();

import equipamentController from "../controllers/equipamentController.js";
import { requireAuth, blockTechnicians  } from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

router.post("/", requireAuth, blockTechnicians, upload.single("photo"), equipamentController.createEquipament);

router.get("/", requireAuth, equipamentController.getAll);

router.get("/:id", requireAuth, equipamentController.getId);

router.put("/:id", requireAuth, blockTechnicians, upload.single("photo"), equipamentController.updateEquipament);

router.delete("/:id", requireAuth, blockTechnicians, equipamentController.deleteEquipament);

export default router;