"use client"
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2 } from "lucide-react";

export default function MatrizDetalle() {
    const { id } = useParams();
    const [dataMatriz, setDataMatriz] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const ObtenerDataMatriz = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/matrices/?id=${id}`);
                setDataMatriz(response.data[0]);
            } catch (error) {
                console.error("Error al obtener la matriz:", error);
            } finally {
                setLoading(false);
            }
        };

        ObtenerDataMatriz();
    }, [id]);

    if (loading) {
        return (
            <div className="h-full w-full flex  items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
                    <p className="text-gray-600 font-medium">Cargando matriz...</p>
                </div>
            </div>
        );
    }

    if (!dataMatriz) {
        return (
            <div className="h-full w-full flex items-center justify-center">
                <p className="text-gray-500">No se encontró la matriz</p>
            </div>
        );
    }

    const funcionesPorProceso = dataMatriz.funciones.reduce((acc: any, func: any) => {
        if (!acc[func.proceso]) acc[func.proceso] = [];
        acc[func.proceso].push(func.funcion);
        return acc;
    }, {});

    return (
        <section className="relative w-full bg-gradient-to-br from-gray-50 to-blue-50 overflow-y-auto">

            <Link href={'/matrices'} className="fixed ml-3">
                <div className="flex justify-center items-center bg-[gray]/50 rounded-full p-2 mt-5 hover:text-amber-50 cursor-pointer">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </div>
            </Link>

            <div className="w-full h-full px-4 py-6 md:px-6 lg:px-8">

                {/* Header */}
                <div className="bg-gradient-to-r from-orange-600/70 to-orange-500/70 text-white p-2 rounded-lg shadow-lg mb-6">
                    <h1 className="text-md font-bold text-center">
                        MATRIZ DE ROLES
                    </h1>
                </div>

                {/* 1. DATOS GENERALES */}
                <div className="mb-6 bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-1 px-6 font-semibold text-base md:text-md">
                        1. DATOS GENERALES
                    </div>

                    <div className="p-4 md:p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
                            {[
                                { label: "NOMBRE DEL ÁREA", value: dataMatriz.nombre_area },
                                { label: "CARGO", value: dataMatriz.cargo },
                                { label: "FECHA DE REVISIÓN", value: dataMatriz.fecha_revision?.split("T")[0] },
                                { label: "COMPAÑÍA", value: dataMatriz.compania },
                                { label: "ESTADO", value: dataMatriz.estado },
                                { label: "VERSIÓN", value: dataMatriz.version },
                            ].map((item, idx) => (
                                <div key={idx} className=" rounded-[3px] overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="bg-slate-500/30 text-[#1f2022] p-1 text-xs font-semibold">
                                        {item.label}
                                    </div>
                                    <div className="bg-white p-1 text-sm text-gray-700">
                                        {item.value || '-'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. FUNCIONES POR PROCESO */}
                <div className="mb-4 bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-4 py-1 font-semibold text-sm md:text-base">
                        2. FUNCIONES POR PROCESO
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-slate-100">
                                    <th className="border border-gray-300 px-3 py-1.5 text-left text-xs font-semibold text-slate-700 w-1/3">
                                        Proceso
                                    </th>
                                    <th className="border border-gray-300 px-3 py-1.5 text-left text-xs font-semibold text-slate-700">
                                        Función
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(funcionesPorProceso).map(([proceso, funciones]) =>
                                    funciones.map((func: string, idx: number) => (
                                        <tr key={`${proceso}-${idx}`} className="hover:bg-slate-50 transition-colors">
                                            {idx === 0 && (
                                                <td rowSpan={funciones.length} className="border border-gray-300 px-3 py-1.5 font-medium text-slate-800 align-top text-xs">
                                                    {proceso}
                                                </td>
                                            )}
                                            <td className="border border-gray-300 px-3 py-1.5 text-xs text-slate-600">
                                                {func}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3. CAMBIOS DE MATRIZ */}
                <div className="mb-4 bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-1 px-4 font-semibold text-sm md:text-base">
                        3. CAMBIOS DE MATRIZ
                    </div>
                    <div className="p-2">
                        {dataMatriz.cambio_matriz.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100">
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700 border-r border-gray-300">
                                                # Revisión
                                            </th>
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700 border-r border-gray-300">
                                                Fecha
                                            </th>
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700">
                                                Observación
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataMatriz.cambio_matriz.map((cambio: any, idx: number) => (
                                            <tr key={idx} className="border-t border-gray-300 hover:bg-slate-50 transition-colors">
                                                <td className="px-3 py-1.5 text-xs text-slate-600 border-r border-gray-300">
                                                    {cambio.numero_revision}
                                                </td>
                                                <td className="px-3 py-1.5 text-xs text-slate-600 border-r border-gray-300">
                                                    {cambio.fecha?.split('T')[0]}
                                                </td>
                                                <td className="px-3 py-1.5 text-xs text-slate-600">
                                                    {cambio.observacion || '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-4 text-slate-500">
                                <p className="text-xs">No hay cambios registrados</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* 4. APLICACIONES Y ROLES */}
                <div className="mb-4 bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-1 px-4 font-semibold text-sm md:text-base">
                        4. APLICACIONES
                    </div>
                    <div className="p-2">
                        {dataMatriz.matriz_aplicacion.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100">
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700 border-r border-gray-300">
                                                Proceso
                                            </th>
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700 border-r border-gray-300">
                                                Aplicación
                                            </th>
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700 border-r border-gray-300">
                                                Perfil / Rol
                                            </th>
                                            <th className="px-3 py-1.5 text-xs font-semibold text-left text-slate-700">
                                                Descripción
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataMatriz.matriz_aplicacion.map((app: any, appIdx: number) => (
                                            app.matriz_aplicacion_rol.map((rol: any, rolIdx: number) => (
                                                <tr key={`${appIdx}-${rolIdx}`} className="hover:bg-slate-50 transition-colors">
                                                    {rolIdx === 0 && (
                                                        <td rowSpan={app.matriz_aplicacion_rol.length} className="border border-gray-300 px-3 py-1.5 text-xs text-slate-600 align-top">
                                                            {dataMatriz.funciones.length > 0 ? dataMatriz.funciones[0].proceso : '-'}
                                                        </td>
                                                    )}
                                                    {rolIdx === 0 && (
                                                        <td rowSpan={app.matriz_aplicacion_rol.length} className="border border-gray-300 px-3 py-1.5 text-xs font-medium text-slate-800 align-top">
                                                            {app.aplicaciones?.nombre_aplicacion || '-'}
                                                        </td>
                                                    )}
                                                    <td className="border border-gray-300 px-3 py-1.5 text-xs text-slate-600">
                                                        {rol.roles?.perfil_esquema_rol || '-'}
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-1.5 text-xs text-slate-600">
                                                        {rol.roles?.descripcion || '-'}
                                                    </td>
                                                </tr>
                                            ))
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-4 text-slate-500">
                                <p className="text-xs">No hay aplicaciones registradas</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </section>
    );
}