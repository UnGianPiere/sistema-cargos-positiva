import type { Request, Response } from "express";
import * as MatricesRepo from "../repositories/matrices.repository.ts";

export const getMatrices = async (req: Request, res: Response) => {
    try {
        // Construimos los filtros solo con valores definidos
        const filters: {
            id?: number;
            cargo?: string;
            nombre_area?: string;
            estado?: string;
        } = {};

        if (req.query.id) filters.id = Number(req.query.id);
        if (req.query.cargo) filters.cargo = String(req.query.cargo);
        if (req.query.nombre_area) filters.nombre_area = String(req.query.nombre_area);
        if (req.query.estado) filters.estado = String(req.query.estado);

        const hasFilters = Object.keys(filters).length > 0;

        const matrices = hasFilters
            ? await MatricesRepo.findByFilters(filters)
            : await MatricesRepo.findAllActivas();

        res.json(matrices);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo matrices" });
    }
};

// Obtener matriz por ID
export const getMatriz = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const matriz = await MatricesRepo.findById(id);
        if (!matriz) return res.status(404).json({ message: "Matriz no encontrada" });
        res.json(matriz);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo matriz" });
    }
};

// Crear nueva matriz
export const createMatriz = async (req: Request, res: Response) => {
    try {
        const nuevaMatriz = await MatricesRepo.createMatriz(req.body);
        res.status(201).json(nuevaMatriz);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creando matriz" });
    }
};

// Actualizar matriz
export const updateMatriz = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const matrizActualizada = await MatricesRepo.updateMatriz(id, req.body);
        res.json(matrizActualizada);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error actualizando matriz" });
    }
};
