import { Head, Deferred } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard({ auth, metrics }) {
    return (
        <AdminLayout
            user={auth.user}
            header="Panel de Administración"
        >
            <Head title="Admin Dashboard" />

            <Deferred data="metrics" fallback={<div className="text-center py-4 text-gray-500 animate-pulse">Cargando métricas...</div>}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-gray-500 text-sm font-medium uppercase">Ventas del Mes</h3>
                                <p className="text-2xl font-bold text-gray-800">{metrics?.sales || '...'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-green-100 text-green-600">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-gray-500 text-sm font-medium uppercase">Pedidos Nuevos</h3>
                                <p className="text-2xl font-bold text-gray-800">{metrics?.orders || '...'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-gray-500 text-sm font-medium uppercase">Clientes Activos</h3>
                                <p className="text-2xl font-bold text-gray-800">{metrics?.customers || '...'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Deferred>

            <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Actividad Reciente</h3>
                <div className="text-gray-500 text-center py-10">
                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    <p>No hay actividad reciente para mostrar.</p>
                </div>
            </div>
        </AdminLayout>
    );
}
