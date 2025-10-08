"use client"
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import AsyncSelect from "react-select/async";

export default function MatricesPage() {
    interface Proceso {
        id?: number;
        nombre_area: string;
        fecha_revision?: string;
        compania?: string;
        cargo?: string;
        estado?: string;
        version?: string;
    }

    interface Matriz {
        id: number;
        nombre_area: string;
        cargo?: string;
        compania?: string;
        estado?: string;
    }

    interface SelectOption {
        value: string;
        label: string;
    }

    const [selectedOption, setSelectedOption] = useState<SelectOption | null>(null);
    const [dataMatrices, setDataMatrices] = useState<Proceso[]>([]);
    const [filteredMatrices, setFilteredMatrices] = useState<Proceso[]>([]);

    const ObtenerDataMatrices = async () => {
        try {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/matrices/`);
            setDataMatrices(response.data);
            setFilteredMatrices(response.data);
        } catch (error: any) {
            console.error(error);
        }
    };

    useEffect(() => {
        ObtenerDataMatrices();
    }, []);

    // Función que filtra por cualquier campo (Área, Cargo, Estado)
    // Devuelve todas las coincidencias como opciones (value = id) para que el usuario
    // vea todas las filas posibles; al seleccionar, handleChange usa el id para
    // filtrar la tabla a la fila exacta.
    const loadOptions = async (inputValue: string): Promise<SelectOption[]> => {
        if (!inputValue) return [];

        const filterText = inputValue.toLowerCase();
        const filtered = dataMatrices.filter(m =>
            (m.nombre_area ?? "").toLowerCase().includes(filterText) ||
            (m.cargo ?? "").toLowerCase().includes(filterText) ||
            (m.estado ?? "").toLowerCase().includes(filterText)
        );

        // Mapear todas las coincidencias a opciones. Usamos el id como `value`
        // para identificar unívocamente la matriz seleccionada. Añadimos la fecha
        // corta en la etiqueta para ayudar a distinguir entradas con el mismo
        // nombre/cargo.
        const options: SelectOption[] = filtered.map(m => ({
            value: m.id?.toString() ?? '',
            // Mostrar Área, Cargo y Estado para distinguir elementos con el mismo nombre
            label: `${m.nombre_area}${m.cargo ? ` - ${m.cargo}` : ''}${m.estado ? ` - ${m.estado}` : ''}`
        }));

        return options;
    };

    const handleChange = (option: SelectOption | null) => {
        // Guardar selección en el state
        setSelectedOption(option);

        if (!option) {
            // Si se limpia el select, mostrar todas
            setFilteredMatrices(dataMatrices);
            return;
        }

        // Primero intentar encontrar por id (value)
        let match = dataMatrices.find(m => m.id?.toString() === option.value);
        if (!match) {
            const search = option.label.toLowerCase();
            match = dataMatrices.find(m =>
                (m.nombre_area ?? '').toLowerCase().includes(search) ||
                (m.cargo ?? '').toLowerCase().includes(search) ||
                (m.estado ?? '').toLowerCase().includes(search)
            );
        }

        if (match) setFilteredMatrices([match]);
        else setFilteredMatrices([]);
    };


    const getEstadoBadge = (estado?: string) => {
        const estadoLower = estado?.toLowerCase() || '';
        if (estadoLower === 'activo') return 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200/50 dark:from-emerald-500/10 dark:to-teal-500/10 dark:text-emerald-400 dark:border-emerald-500/30';
        if (estadoLower === 'inactivo') return 'bg-gradient-to-r from-rose-50 to-pink-50 text-rose-700 border-rose-200/50 dark:from-rose-500/10 dark:to-pink-500/10 dark:text-rose-400 dark:border-rose-500/30';
        if (estadoLower === 'pendiente') return 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border-amber-200/50 dark:from-amber-500/10 dark:to-orange-500/10 dark:text-amber-400 dark:border-amber-500/30';
        return 'bg-gradient-to-r from-slate-50 to-gray-50 text-slate-700 border-slate-200/50 dark:from-slate-500/10 dark:to-gray-500/10 dark:text-slate-400 dark:border-slate-500/30';
    };

    return (
        <section className="flex-1 p-3 sm:p-4 lg:p-6 min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="max-w-full mx-auto">

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-600 via-orange-700 to-amber-600 dark:from-white dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent">
                            Matrices de Control
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                            Gestiona y visualiza todas tus matrices
                        </p>
                    </div>
                    <button className="group w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2 px-4 text-sm rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02]">
                        <svg className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Crear Matriz</span>
                    </button>
                </div>

                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-3 sm:p-4 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 border border-slate-200/50 dark:border-slate-700/50">
                    {/* Filtro único */}
                    <div className="mb-4">
                        <AsyncSelect
                            cacheOptions
                            defaultOptions
                            loadOptions={loadOptions}
                            onChange={handleChange}
                            value={selectedOption}
                            placeholder="Buscar Área, Cargo o Estado..."
                            isClearable
                            className="w-full text-sm"
                        />
                    </div>

                    {/* Tabla */}
                    <div className="overflow-x-auto overflow-y-auto max-h-[calc(100vh-300px)] rounded-lg border border-slate-200/50 dark:border-slate-700/50">
                        <table className="min-w-full text-left">
                            <thead className="bg-gradient-to-r from-slate-50 to-blue-50/95 dark:from-slate-800/50 dark:to-blue-900/20 sticky top-0">
                                <tr>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300">Área</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300 hidden md:table-cell">Cargo</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300">Fecha</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300">Compañía</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300">Estado</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300">Ver.</th>
                                    <th className="p-2 sm:p-3 font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-300 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 bg-white dark:bg-slate-900">
                                {filteredMatrices.map((matriz, index) => (
                                    <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/30 dark:hover:from-blue-900/10 dark:hover:to-indigo-900/10 transition-all duration-200">
                                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">{matriz.nombre_area}</td>
                                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 hidden md:table-cell">{matriz.cargo || '-'}</td>
                                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">{matriz.fecha_revision?.split('T')[0] || '-'}</td>
                                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">{matriz.compania || '-'}</td>
                                        <td className="p-2 sm:p-3">
                                            <span className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full border ${getEstadoBadge(matriz.estado)}`}>
                                                {matriz.estado || '-'}
                                            </span>
                                        </td>
                                        <td className="p-2 sm:p-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">{matriz.version || '-'}</td>
                                        <td className="p-2 sm:p-3 text-right">
                                            <div className="flex items-center justify-end gap-0.5">
                                                <Link href={`/matrices/${matriz.id}`} className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 p-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
}
