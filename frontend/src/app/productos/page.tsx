import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

// Types
type Product = {
  id: number;
  name: string;
  slug: string;
  price: string;
  stock_quantity: number;
  category?: { name: string, slug: string };
};

type Category = {
  id: number;
  name: string;
  slug: string;
  children?: Category[];
};

type PaginatedResponse = {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
};

export default async function CatalogPage(props: { searchParams: Promise<{ page?: string, category?: string, search?: string }> }) {
  const searchParams = await props.searchParams;
  const page = searchParams.page || '1';
  const categoryFilter = searchParams.category || '';
  const searchFilter = searchParams.search || '';

  // Fetch data
  let products: PaginatedResponse | null = null;
  let categories: Category[] = [];

  try {
    const categoriesRes = await fetch("http://127.0.0.1:8000/api/storefront/categories", { next: { revalidate: 300 } });
    if (categoriesRes.ok) categories = await categoriesRes.json();

    const url = new URL("http://127.0.0.1:8000/api/storefront/products");
    url.searchParams.append('page', page);
    if (categoryFilter) url.searchParams.append('category', categoryFilter);
    if (searchFilter) url.searchParams.append('search', searchFilter);

    const productsRes = await fetch(url.toString(), { cache: 'no-store' });
    if (productsRes.ok) products = await productsRes.json();
  } catch (e) {
    console.error("Error fetching catalog", e);
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Catálogo de Productos</h1>
          <p className="text-gray-400 mt-2">Encuentra todo el equipo y consumibles que necesitas.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="font-bold text-lg text-slate-900 mb-4">Categorías</h2>
            
            {/* Link to show all */}
            <Link 
              href="/productos" 
              className={`block mb-3 ${!categoryFilter ? 'font-bold text-orange-500' : 'text-gray-600 hover:text-blue-900'}`}
            >
              Todos los Productos
            </Link>

            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link 
                    href={`/productos?category=${cat.slug}`}
                    className={`block ${categoryFilter === cat.slug ? 'font-bold text-orange-500' : 'text-gray-600 hover:text-blue-900'}`}
                  >
                    {cat.name}
                  </Link>
                  {/* Si hay subcategorías (Legacy DB migration might not have nested them properly yet, but we support it) */}
                  {cat.children && cat.children.length > 0 && (
                    <ul className="ml-4 mt-2 space-y-1">
                      {cat.children.map(subcat => (
                        <li key={subcat.id}>
                          <Link 
                            href={`/productos?category=${subcat.slug}`}
                            className={`block text-sm ${categoryFilter === subcat.slug ? 'font-bold text-orange-500' : 'text-gray-500 hover:text-blue-900'}`}
                          >
                            - {subcat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {!products ? (
            <div className="text-center py-20 text-gray-500">Cargando productos...</div>
          ) : products.data.length === 0 ? (
            <div className="bg-white p-10 rounded-xl text-center border border-gray-100">
              <span className="text-4xl mb-4 block">🔍</span>
              <h3 className="text-xl font-bold text-slate-900">No se encontraron productos</h3>
              <p className="text-gray-500 mt-2">Intenta seleccionando otra categoría.</p>
              <Link href="/productos" className="mt-6 inline-block bg-blue-900 text-white px-6 py-2 rounded">Ver Todo</Link>
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="mb-6 flex justify-between items-center text-sm text-gray-500">
                <span>Mostrando página {products.current_page} de {products.last_page} ({products.total} productos)</span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.data.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden flex flex-col group">
                    <div className="aspect-square bg-gray-50 flex items-center justify-center relative overflow-hidden">
                      <img loading="lazy" 
                        src={`https://ui-avatars.com/api/?name=${product.name.charAt(0)}&background=random&color=fff&size=256`} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.stock_quantity > 0 && (
                        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow">
                          En Stock
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2 leading-tight">
                        <Link href={`/producto/${product.slug}`} className="hover:text-blue-900 transition">
                          {product.name}
                        </Link>
                      </h3>
                      <div className="mt-auto pt-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                          <span className="text-xl font-black text-gray-900">${Number(product.price).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                          <span className="text-xs text-orange-500 font-bold flex items-center bg-orange-50 px-2 py-1 rounded-full">⭐ 4.8</span>
                        </div>
                        <AddToCartButton productId={product.id} className="w-full py-2.5 rounded bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {products.last_page > 1 && (
                <div className="mt-12 flex justify-center space-x-2">
                  {products.current_page > 1 && (
                    <Link 
                      href={`/productos?page=${products.current_page - 1}${categoryFilter ? `&category=${categoryFilter}` : ''}${searchFilter ? `&search=${searchFilter}` : ''}`}
                      className="px-4 py-2 border border-gray-300 rounded bg-white text-slate-900 hover:bg-gray-50"
                    >
                      Anterior
                    </Link>
                  )}
                  
                  <span className="px-4 py-2 border border-blue-900 bg-blue-900 text-white rounded">
                    {products.current_page}
                  </span>

                  {products.current_page < products.last_page && (
                    <Link 
                      href={`/productos?page=${products.current_page + 1}${categoryFilter ? `&category=${categoryFilter}` : ''}${searchFilter ? `&search=${searchFilter}` : ''}`}
                      className="px-4 py-2 border border-gray-300 rounded bg-white text-slate-900 hover:bg-gray-50"
                    >
                      Siguiente
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
