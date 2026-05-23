import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ auth, category }) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name || '',
        slug: category.slug || '',
        description: category.description || '',
        parent_id: category.parent_id || '',
        meta_title: category.meta_title || '',
        meta_description: category.meta_description || '',
        meta_keywords: category.meta_keywords || '',
        is_active: category.is_active,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.categories.update', category.id));
    };

    return (
        <AdminLayout
            user={auth.user}
            header={`Editar Categoría: ${category.name}`}
        >
            <Head title={`Editar Categoría: ${category.name}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-xl sm:rounded-2xl border border-gray-100">
                        <form onSubmit={submit} className="p-8">
                            <div className="space-y-8">
                                {/* Basic Info */}
                                <div>
                                    <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-2">Información Básica</h3>
                                    <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Nombre *</label>
                                            <div className="mt-1">
                                                <input
                                                    type="text"
                                                    value={data.name}
                                                    onChange={e => setData('name', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                    required
                                                />
                                                {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Slug</label>
                                            <div className="mt-1">
                                                <input
                                                    type="text"
                                                    value={data.slug}
                                                    onChange={e => setData('slug', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                />
                                                {errors.slug && <p className="mt-2 text-sm text-red-600">{errors.slug}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Categoría Padre</label>
                                            <div className="mt-1">
                                                <select
                                                    value={data.parent_id || ''}
                                                    onChange={e => setData('parent_id', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                >
                                                    <option value="">Ninguna (Categoría Raíz)</option>
                                                    {categories.map(cat => (
                                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                    ))}
                                                </select>
                                                {errors.parent_id && <p className="mt-2 text-sm text-red-600">{errors.parent_id}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Descripción</label>
                                            <div className="mt-1">
                                                <textarea
                                                    rows={4}
                                                    value={data.description}
                                                    onChange={e => setData('description', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <div className="flex items-center">
                                                <input
                                                    id="is_active"
                                                    type="checkbox"
                                                    checked={data.is_active}
                                                    onChange={e => setData('is_active', e.target.checked)}
                                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer"
                                                />
                                                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900 cursor-pointer">
                                                    Categoría Activa (Visible)
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* SEO */}
                                <div className="pt-8">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-2">Optimización SEO</h3>
                                    <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Título</label>
                                            <div className="mt-1">
                                                <input
                                                    type="text"
                                                    value={data.meta_title}
                                                    onChange={e => setData('meta_title', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Descripción</label>
                                            <div className="mt-1">
                                                <textarea
                                                    rows={3}
                                                    value={data.meta_description}
                                                    onChange={e => setData('meta_description', e.target.value)}
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                />
                                            </div>
                                        </div>
                                        
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Keywords</label>
                                            <div className="mt-1">
                                                <input
                                                    type="text"
                                                    value={data.meta_keywords}
                                                    onChange={e => setData('meta_keywords', e.target.value)}
                                                    placeholder="separadas, por, comas"
                                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md transition-shadow"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 flex justify-end gap-x-3 border-t mt-8">
                                <Link
                                    href={route('admin.categories.index')}
                                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
                                >
                                    Guardar Cambios
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
