import express from "express";

const router = express.Router();

import locationController from "../controllers/locationController.js";
import { requireAuth, blockTechnicians } from "../middlewares/auth.js";

router.get("/", requireAuth, blockTechnicians, locationController.getAll);

router.get("/:id", requireAuth, blockTechnicians, locationController.getById);

router.post("/", requireAuth, blockTechnicians, locationController.create);

router.put("/:id", requireAuth, blockTechnicians, locationController.update);

router.delete("/:id", requireAuth, blockTechnicians, locationController.deleteLocation);

export default router;