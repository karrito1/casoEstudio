// las rutas del modulo paciente

import { Router } from "express";
import * as predioRt from "../controllers/predio.controller.js";
const router = Router();

router.get("/predio/listarTodos", predioRt.getPredios);
router.get("/predio/listarId/:id", predioRt.getPrediosId);
router.post("/predio/crearPredio", predioRt.createPredio);
router.put("/predio/eliminarId/:id", predioRt.deletepredio);
router.put(
  "/predio/actualizarPredio/:id",
  predioRt.updatepredio
);

export default router;
