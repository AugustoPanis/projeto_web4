import express from "express";

const router = express.Router();

import clientController from "../controllers/clientController.js";
import { requireAuth, blockTechnicians } from "../middlewares/auth.js";


router.get("/", requireAuth, blockTechnicians,  clientController.getAll);

router.get("/:id", requireAuth, blockTechnicians, clientController.getId);

router.post("/", clientController.createClient);

router.put("/:id", requireAuth, blockTechnicians, clientController.updateClient);

router.delete("/:id", requireAuth, blockTechnicians, clientController.deleteClient);

export default router;