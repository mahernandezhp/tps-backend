import { useState } from 'react';
import { Link } from '@inertiajs/react';

export default function AdminLayout({ user, header, children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Top Navigation Bar (Brand & User Profile) */}
            <header className="bg-gray-900 text-white shadow-md z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo / Brand */}
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold uppercase tracking-wider text-indigo-400">TPS Admin</span>
                        </div>
                        
                        {/* Desktop User Profile */}
                        <div className="hidden md:block">
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-300 text-sm font-medium">{user?.name}</span>
                                <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <Link 
                                    href={route('logout')} 
                                    method="post" 
                                    as="button" 
                                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors bg-gray-800 px-3 py-1.5 rounded-md"
                                >
                                    Salir
                                </Link>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex md:hidden">
                            <button 
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
                            >
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {mobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Secondary Navigation Bar (Menu Links) */}
            <nav className="bg-white shadow-sm border-b border-gray-200 z-10 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex space-x-8 h-14">
                        <Link 
                            href={route('admin.dashboard')} 
                            className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${route().current('admin.dashboard') ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                            Dashboard
                        </Link>

                        <div className="flex items-center">
                            <span className="text-gray-300 text-sm">|</span>
                        </div>

                        <Link 
                            href={route('admin.products.index')} 
                            className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${route().current('admin.products.*') ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                            Productos
                        </Link>

                        <Link 
                            href={route('admin.categories.index')} 
                            className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${route().current('admin.categories.*') ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                            Categorías
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu (Dropdown) */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 shadow-sm">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link 
                            href={route('admin.dashboard')} 
                            className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${route().current('admin.dashboard') ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
                        >
                            Dashboard
                        </Link>
                        <Link 
                            href={route('admin.products.index')} 
                            className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${route().current('admin.products.*') ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
                        >
                            Productos
                        </Link>
                        <Link 
                            href={route('admin.categories.index')} 
                            className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${route().current('admin.categories.*') ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
                        >
                            Categorías
                        </Link>
                    </div>
                    <div className="pt-4 pb-3 border-t border-gray-200">
                        <div className="flex items-center px-4">
                            <div className="flex-shrink-0">
                                <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                            </div>
                            <div className="ml-3">
                                <div className="text-base font-medium text-gray-800">{user?.name}</div>
                            </div>
                        </div>
                        <div className="mt-3 space-y-1">
                            <Link 
                                href={route('logout')} 
                                method="post" 
                                as="button" 
                                className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
                            >
                                Salir
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Page Header (Title) */}
            {header && (
                <div className="bg-white/50 backdrop-blur-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                            {header}
                        </h1>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 max-w-7xl w-full mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
