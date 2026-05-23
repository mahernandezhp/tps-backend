import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth, categories }) {
    return (
        <AdminLayout
            user={auth.user}
            header="Categorías"
        >
            <Head title="Categorías" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div className="relative">
                            <input type="text" placeholder="Buscar categorías..." className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-sm" />
                        </div>
                        <Link 
                            href={route('admin.categories.create')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded shadow"
                        >
                            + Nueva Categoría
                        </Link>
                    </div>
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-0 text-gray-900 overflow-x-auto">
                            <table className="w-full text-left table-auto min-w-max border-collapse">
                                <thead>
                                    <tr>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                ID
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                Nombre
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                Estado
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-gray-200 bg-gray-50">
                                            <p className="block font-sans text-xs font-semibold leading-none text-gray-500 uppercase tracking-wider">
                                                Acciones
                                            </p>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {categories.data.map((category) => (
                                        <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                                                    {category.id}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                                                    {category.name}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${category.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {category.is_active ? 'Activo' : 'Inactivo'}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex space-x-2">
                                                    <Link href={route('admin.categories.edit', category.id)} className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">Editar</Link>
                                                    <Link href={route('admin.categories.destroy', category.id)} method="delete" as="button" className="text-red-600 hover:text-red-900 font-medium text-sm">Eliminar</Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            {/* Pagination */}
                            <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
                                <div className="flex-1 flex justify-between sm:hidden">
                                    <Link href={categories.prev_page_url || '#'} className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Previous</Link>
                                    <Link href={categories.next_page_url || '#'} className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Next</Link>
                                </div>
                                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-sm text-gray-700">
                                            Mostrando <span className="font-medium">{categories.from}</span> a <span className="font-medium">{categories.to}</span> de <span className="font-medium">{categories.total}</span> resultados
                                        </p>
                                    </div>
                                    <div>
                                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                            {categories.links.map((link, key) => (
                                                <Link 
                                                    key={key} 
                                                    href={link.url || '#'} 
                                                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${link.active ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600' : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'}`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ))}
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
