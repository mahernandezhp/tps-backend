import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth, products }) {
    return (
        <AdminLayout
            user={auth.user}
            header="Productos (Catálogo)"
        >
            <Head title="Productos" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div className="relative">
                            <input type="text" placeholder="Buscar productos..." className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-sm" />
                        </div>
                        <Link 
                            href={route('admin.products.create')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded shadow"
                        >
                            + Nuevo Producto
                        </Link>
                    </div>
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-0 text-gray-900 overflow-x-auto">
                            <table className="w-full text-left table-auto min-w-max border-collapse">
                                <thead>
                                    <tr>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                ID / SKU
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                Nombre
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                Precio
                                            </p>
                                        </th>
                                        <th className="p-4 border-b border-blue-gray-100 bg-blue-gray-50">
                                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                                                Stock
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
                                    {products.data.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                                                    {product.id} <br/>
                                                    <span className="text-xs text-gray-500">{product.sku}</span>
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                                                    {product.name}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                                                    ${product.price}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p className="block font-sans text-sm antialiased font-normal leading-normal text-gray-900">
                                                    {product.stock_quantity}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex space-x-2">
                                                    <Link href={route('admin.products.edit', product.id)} className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">Editar</Link>
                                                    <Link href={route('admin.products.destroy', product.id)} method="delete" as="button" className="text-red-600 hover:text-red-900 font-medium text-sm">Eliminar</Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            {/* Pagination */}
                            <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
                                <div className="flex-1 flex justify-between sm:hidden">
                                    <Link href={products.prev_page_url || '#'} className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Previous</Link>
                                    <Link href={products.next_page_url || '#'} className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Next</Link>
                                </div>
                                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-sm text-gray-700">
                                            Mostrando <span className="font-medium">{products.from}</span> a <span className="font-medium">{products.to}</span> de <span className="font-medium">{products.total}</span> resultados
                                        </p>
                                    </div>
                                    <div>
                                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                            {products.links.map((link, key) => (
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
