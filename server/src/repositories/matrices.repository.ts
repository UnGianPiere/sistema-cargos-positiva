import { PrismaClient } from "../../generated/prisma/index.js"; // Ajusta la ruta a tu prisma client

const prisma = new PrismaClient();

// Relaciones incluidas para fetch completo
const includeRelations = {
    cambio_matriz: true,
    funciones: true,
    matriz_aplicacion: {
        include: {
            aplicaciones: true,
            matriz_aplicacion_rol: {
                include: { roles: true },
            },
        },
    },
};

// Buscar todas matrices activas
export const findAllActivas = async () => {
    return prisma.matrices.findMany({
        where: { estado: "ACTIVO" },
    });
};

// Buscar matriz por ID
export const findById = async (id: number) => {
    return prisma.matrices.findUnique({
        where: { id },
        include: includeRelations,
    });
};

// Crear nueva matriz
export const createMatriz = async (data: any) => {
    return prisma.matrices.create({
        data,
        include: includeRelations,
    });
};

// Actualizar matriz
export const updateMatriz = async (id: number, data: any) => {
    return prisma.matrices.update({
        where: { id },
        data,
        include: includeRelations,
    });
};

// 🔹 Buscar con filtros opcionales
export const findByFilters = async (filters: {
    id?: number;
    cargo?: string;
    nombre_area?: string;
    estado?: string;
}) => {
    const where: any = {};

    if (filters.id !== undefined) where.id = filters.id;
    if (filters.cargo) where.cargo = { contains: filters.cargo, mode: "insensitive" };
    if (filters.nombre_area) where.nombre_area = { contains: filters.nombre_area, mode: "insensitive" };
    if (filters.estado) where.estado = filters.estado;

    return prisma.matrices.findMany({
        where,
        include: includeRelations,
    });
};
