import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

// Definición de tipos
type Product = {
  id: number;
  name: string;
  slug: string;
  price: string;
  stock_quantity: number;
  category?: { name: string };
};

type ApiResponse = Product[];

export default async function Home() {
  let products: ApiResponse = [];
  let error = null;

  try {
    // Fetch featured products from the backend API
    const res = await fetch("http://127.0.0.1:8000/api/storefront/products/featured", {
      next: { revalidate: 60 } // Revalidar cada minuto
    });
    
    if (res.ok) {
      products = await res.json();
    } else {
      error = "No se pudieron cargar los productos destacados.";
    }
  } catch (e) {
    error = "Error de conexión con la API.";
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative text-white min-h-[400px] flex items-center rounded-2xl overflow-hidden shadow-sm">
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-slate-800"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504913659239-6aba0005d52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
          >
            <div className="absolute inset-0 bg-slate-900/70"></div>
          </div>

          <div className="relative z-10 p-12 md:p-20 w-full">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight uppercase">
                Soldadura Profesional <br/>al Alcance
              </h1>
              <p className="text-lg text-gray-200 mb-8">
                Descubre los Mejores Equipos y<br/>Soluciones Industriales
              </p>
              <div className="flex">
                <Link href="/productos" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded shadow-sm text-sm transition">
                  Ver Catálogo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Principales */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Llegadas Recientes</h2>
            <Link href="/productos" className="text-blue-900 font-semibold hover:text-orange-500 transition">
              Ver todos &rarr;
            </Link>
          </div>

          {error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg">
              {error}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {products.slice(0,6).map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group p-3">
                    <div className="aspect-square bg-white flex items-center justify-center relative overflow-hidden group mb-3">
                      <img loading="lazy" 
                        src={`https://ui-avatars.com/api/?name=${product.name.charAt(0)}&background=random&color=fff&size=256`} 
                        alt={product.name} 
                        className="w-4/5 h-4/5 object-cover group-hover:scale-105 transition-transform duration-300 mx-auto"
                      />
                    </div>
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 leading-tight">
                        <Link href={`/producto/${product.slug}`} className="hover:text-blue-900">
                          {product.name}
                        </Link>
                      </h3>
                      <div className="mt-auto flex items-center justify-between mb-3">
                        <span className="text-base font-black text-gray-900">${Number(product.price).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                        <span className="text-xs text-orange-500 font-bold flex items-center">⭐ 4.8</span>
                      </div>
                      <AddToCartButton productId={product.id} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom 2-column Grid */}
              <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Nuevas Llegadas */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Nuevas Llegadas</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {products.slice(6,9).map((product) => (
                      <div key={'nl-'+product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group p-3 text-center">
                        <div className="aspect-square bg-white flex items-center justify-center relative overflow-hidden group mb-2">
                          <img loading="lazy" 
                            src={`https://ui-avatars.com/api/?name=${product.name.charAt(0)}&background=random&color=fff&size=256`} 
                            alt={product.name} 
                            className="w-4/5 h-4/5 object-cover group-hover:scale-105 transition-transform duration-300 mx-auto"
                          />
                        </div>
                        <h3 className="font-bold text-gray-900 text-xs line-clamp-1 leading-tight">
                          <Link href={`/producto/${product.slug}`} className="hover:text-blue-900">
                            {product.name}
                          </Link>
                        </h3>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Categorías Destacadas (using fake products as placeholders for the mockup) */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Categorías Destacadas</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {products.slice(0,3).map((product) => (
                      <div key={'cat-'+product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group p-3 text-center">
                        <div className="aspect-square bg-white flex items-center justify-center relative overflow-hidden group mb-2">
                          <img loading="lazy" 
                            src={`https://ui-avatars.com/api/?name=Cat&background=random&color=fff&size=256`} 
                            alt={product.name} 
                            className="w-4/5 h-4/5 object-cover group-hover:scale-105 transition-transform duration-300 mx-auto rounded-full"
                          />
                        </div>
                        <h3 className="font-bold text-gray-900 text-xs line-clamp-1 leading-tight">
                          <Link href="/productos" className="hover:text-blue-900">
                            {product.category?.name || 'Categoría'}
                          </Link>
                        </h3>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
