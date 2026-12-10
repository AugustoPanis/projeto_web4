import express from "express";

const router = express.Router();

import technicianController from "../controllers/technicianController.js";

import { requireAuth, blockTechnicians } from "../middlewares/auth.js";

router.get("/", requireAuth, technicianController.getAll);

router.get("/:id", requireAuth, technicianController.getId);

router.post("/", requireAuth, blockTechnicians,  technicianController.createTechnician);

router.put("/:id", requireAuth, blockTechnicians, technicianController.updateTechnician);

router.delete("/:id", requireAuth, blockTechnicians, technicianController.deleteTechnician);

export default router;