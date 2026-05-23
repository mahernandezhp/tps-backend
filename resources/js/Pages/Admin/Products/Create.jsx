import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Tab } from '@headlessui/react';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Create({ auth, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        sku: '',
        price: '',
        stock_quantity: 0,
        category_id: '',
        short_description: '',
        description: '',
        meta_title: '',
        meta_description: '',
        meta_keywords: '',
        is_active: true,
        images: [],
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.products.store'), {
            forceFormData: true,
        });
    };

    const handleImageChange = (e) => {
        setData('images', Array.from(e.target.files));
    };

    return (
        <AdminLayout
            user={auth.user}
            header="Crear Producto"
        >
            <Head title="Crear Producto" />

            <div className="py-12">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="bg-white overflow-hidden shadow-xl sm:rounded-2xl border border-gray-100 p-8">
                        
                        <Tab.Group>
                            <Tab.List className="flex space-x-1 rounded-xl bg-indigo-900/5 p-1 mb-6">
                                {['Información Básica', 'Imágenes', 'Cantidades', 'SEO'].map((category) => (
                                    <Tab
                                        key={category}
                                        className={({ selected }) =>
                                            classNames(
                                            'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                                            'ring-white ring-opacity-60 ring-offset-2 ring-offset-indigo-400 focus:outline-none focus:ring-2',
                                            selected
                                                ? 'bg-white shadow text-indigo-700'
                                                : 'text-gray-600 hover:bg-white/[0.12] hover:text-indigo-600'
                                            )
                                        }
                                    >
                                        {category}
                                    </Tab>
                                ))}
                            </Tab.List>

                            <Tab.Panels className="mt-2">
                                {/* TAB 1: INFORMACIÓN BÁSICA */}
                                <Tab.Panel className="rounded-xl bg-white p-3 focus:outline-none focus:ring-2 ring-offset-2 ring-offset-indigo-400 ring-white ring-opacity-60">
                                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Nombre del Producto *</label>
                                            <div className="mt-1">
                                                <input type="text" required value={data.name} onChange={e => setData('name', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                                {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700">Referencia (SKU)</label>
                                            <div className="mt-1">
                                                <input type="text" value={data.sku} onChange={e => setData('sku', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                                {errors.sku && <p className="mt-2 text-sm text-red-600">{errors.sku}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700">Categoría Principal</label>
                                            <div className="mt-1">
                                                <select value={data.category_id} onChange={e => setData('category_id', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md">
                                                    <option value="">Seleccione Categoría</option>
                                                    {categories.map(cat => (
                                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                    ))}
                                                </select>
                                                {errors.category_id && <p className="mt-2 text-sm text-red-600">{errors.category_id}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700">Precio de Venta ($) *</label>
                                            <div className="mt-1">
                                                <input type="number" step="0.01" required value={data.price} onChange={e => setData('price', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                                {errors.price && <p className="mt-2 text-sm text-red-600">{errors.price}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label className="block text-sm font-medium text-gray-700">Estado</label>
                                            <div className="mt-2 flex items-center">
                                                <input id="is_active" type="checkbox" checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer" />
                                                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900 cursor-pointer">Producto Activo (Visible)</label>
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Resumen (Descripción Corta)</label>
                                            <div className="mt-1">
                                                <textarea rows={2} value={data.short_description} onChange={e => setData('short_description', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Descripción Completa</label>
                                            <div className="mt-1">
                                                <textarea rows={5} value={data.description} onChange={e => setData('description', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Panel>

                                {/* TAB 2: IMÁGENES */}
                                <Tab.Panel className="rounded-xl bg-white p-3 focus:outline-none focus:ring-2 ring-offset-2 ring-offset-indigo-400 ring-white ring-opacity-60">
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                        <div className="space-y-1 text-center">
                                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <div className="flex text-sm text-gray-600 justify-center">
                                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                                    <span>Sube un archivo</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleImageChange} accept="image/*" />
                                                </label>
                                                <p className="pl-1">o arrastra y suelta</p>
                                            </div>
                                            <p className="text-xs text-gray-500">PNG, JPG, GIF hasta 10MB</p>
                                        </div>
                                    </div>
                                    {data.images.length > 0 && (
                                        <div className="mt-4">
                                            <h4 className="text-sm font-medium text-gray-700">Archivos seleccionados:</h4>
                                            <ul className="mt-2 list-disc pl-5 text-sm text-gray-500">
                                                {data.images.map((img, i) => (
                                                    <li key={i}>{img.name}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </Tab.Panel>

                                {/* TAB 3: CANTIDADES */}
                                <Tab.Panel className="rounded-xl bg-white p-3 focus:outline-none focus:ring-2 ring-offset-2 ring-offset-indigo-400 ring-white ring-opacity-60">
                                    <div className="sm:col-span-1 mb-6">
                                        <label className="block text-sm font-medium text-gray-700">Stock Total *</label>
                                        <div className="mt-1">
                                            <input type="number" required min="0" value={data.stock_quantity} onChange={e => setData('stock_quantity', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            {errors.stock_quantity && <p className="mt-2 text-sm text-red-600">{errors.stock_quantity}</p>}
                                        </div>
                                    </div>
                                    
                                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                                        <div className="flex">
                                            <div className="ml-3">
                                                <p className="text-sm text-yellow-700">
                                                    Las combinaciones (variantes como Talla y Color) estarán disponibles en una próxima actualización del panel, por ahora este es el stock principal.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Panel>

                                {/* TAB 4: SEO */}
                                <Tab.Panel className="rounded-xl bg-white p-3 focus:outline-none focus:ring-2 ring-offset-2 ring-offset-indigo-400 ring-white ring-opacity-60">
                                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">URL Amigable (Slug)</label>
                                            <div className="mt-1">
                                                <input type="text" value={data.slug} onChange={e => setData('slug', e.target.value)} placeholder="Se genera automáticamente si se deja en blanco" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                                {errors.slug && <p className="mt-2 text-sm text-red-600">{errors.slug}</p>}
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Título</label>
                                            <div className="mt-1">
                                                <input type="text" value={data.meta_title} onChange={e => setData('meta_title', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Descripción</label>
                                            <div className="mt-1">
                                                <textarea rows={3} value={data.meta_description} onChange={e => setData('meta_description', e.target.value)} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                        
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Meta Keywords</label>
                                            <div className="mt-1">
                                                <input type="text" value={data.meta_keywords} onChange={e => setData('meta_keywords', e.target.value)} placeholder="separadas, por, comas" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Panel>
                            </Tab.Panels>
                        </Tab.Group>

                        <div className="pt-8 flex justify-end gap-x-3 border-t mt-8">
                            <Link
                                href={route('admin.products.index')}
                                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                            >
                                Guardar Producto
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
