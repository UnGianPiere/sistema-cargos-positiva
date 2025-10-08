import Image from "next/image"

export default function Header() {
    return (
        <header className="bg-gradient-to-r from-[#c48614d8] via-[#d8a13a] to-[#996b15] text-white shadow-xl relative z-10 border-b border-[#e7c584]">
            <div className="container mx-auto px-2 sm:px-4 py-2 sm:py-3">
                <div className="flex items-center justify-between">
                    {/* Botón menú móvil */}
                    <button
                        className="lg:hidden bg-gradient-to-r from-slate-600 to-slate-700 text-white p-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 border border-slate-500 mr-3"
                    /*  */
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>

                    {/* Logo y título */}
                    <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-1">
                        <div className="flex-shrink-0">
                            <div className="flex justify-center">
                                <div className="relative h-18 w-18  rounded-full bg-amber-300">
                                    <Image
                                        src="/icon.webp"
                                        fill={true}
                                        alt="Picture of the author"
                                        className="object-cover rounded-full"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="min-w-0 flex-1">
                            <h1 className="text-sm sm:text-lg lg:text-xl font-bold text-white truncate">
                                LA POSITIVA SEGUROS
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-200 truncate">Sistema de Gestión de Roles</p>
                        </div>
                    </div>

                    {/* Información de usuario - Desktop */}
                    <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
                        <div className="text-right">

                            <span className="text-xs text-emerald-300 flex items-center justify-end">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-1 animate-pulse"></div>
                                Sesión activa
                            </span>
                        </div>
                        <button

                            className="bg-slate-500/70 hover:bg-slate-800 px-4 py-2 rounded-lg text-sm transition-all duration-200 hover:shadow-lg border border-slate-400">
                            Cerrar Sesión
                        </button>
                    </div>
                </div>


                {/* {isMenuOpen && (
                    <div className="z-20 lg:hidden mt-4 pt-4 border-t border-slate-500 animate-fadeIn">
                        <div className="flex flex-col space-y-3">

                            <div className="text-center sm:text-left">
                                <span className="text-sm font-medium">Usuario: {user?.username}</span>
                                <div className="text-xs text-emerald-300 flex items-center justify-center sm:justify-start mt-1">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full mr-1 animate-pulse"></div>
                                    Sesión activa
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="bg-slate-500/70 hover:bg-slate-800 px-4 py-2 rounded-lg text-sm w-full transition-all duration-200 border border-slate-400">
                                Cerrar Sesión
                            </button>
                        </div>
                    </div>
                )} */}
            </div>
        </header>
    )
}