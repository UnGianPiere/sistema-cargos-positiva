// src/routes/matrices.routes.ts
import { Router } from "express";
import * as MatricesController from "../controllers/matrices.controller.ts";

const router = Router();

// Rutas principales
router.get("/", MatricesController.getMatrices);   // Todas o con filtros
router.get("/:id", MatricesController.getMatriz); // Por ID
router.post("/", MatricesController.createMatriz); // Crear
router.put("/:id", MatricesController.updateMatriz); // Actualizar

export default router;
