import { notFound } from 'next/navigation';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

// Types
type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  sku: string;
  stock_quantity: number;
  category?: { name: string, slug: string };
};

// Generar Metadatos dinámicos para SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/storefront/products/${slug}`);
    if (res.ok) {
      const product: Product = await res.json();
      return {
        title: `${product.name} | Todo Para Soldar`,
        description: product.description ? product.description.substring(0, 150) + '...' : `Comprar ${product.name} al mejor precio.`,
      };
    }
  } catch (e) {
    //
  }

  return { title: 'Producto no encontrado | Todo Para Soldar' };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  let product: Product | null = null;

  try {
    const res = await fetch(`http://127.0.0.1:8000/api/storefront/products/${slug}`, { cache: 'no-store' });
    if (res.ok) {
      product = await res.json();
    }
  } catch (e) {
    console.error("Error fetching product", e);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="text-sm mb-8 flex text-gray-500">
          <Link href="/" className="hover:text-blue-900">Inicio</Link>
          <span className="mx-2">/</span>
          <Link href="/productos" className="hover:text-blue-900">Catálogo</Link>
          <span className="mx-2">/</span>
          {product.category && (
            <>
              <Link href={`/productos?category=${product.category.slug}`} className="hover:text-blue-900">{product.category.name}</Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 bg-gray-50 p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
            <img loading="lazy" 
              src={`https://ui-avatars.com/api/?name=${product.name.charAt(0)}&background=random&color=fff&size=512`} 
              alt={product.name} 
              className="w-full max-w-md h-auto shadow-lg rounded-xl"
            />
          </div>

          {/* Product Details */}
          <div className="w-full md:w-1/2 p-8 lg:p-12">
            {product.stock_quantity > 0 ? (
              <span className="inline-block bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded-full mb-4">
                En Stock ({product.stock_quantity} unidades)
              </span>
            ) : (
              <span className="inline-block bg-red-100 text-red-800 text-sm font-bold px-3 py-1 rounded-full mb-4">
                Agotado
              </span>
            )}
            
            <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2 leading-tight">
              {product.name}
            </h1>
            <p className="text-gray-500 text-sm mb-6">SKU: {product.sku || 'N/A'}</p>

            <div className="text-4xl font-black text-blue-900 mb-8">
              ${Number(product.price).toLocaleString('es-MX', {minimumFractionDigits: 2})}
              <span className="text-sm font-normal text-gray-500 ml-2">MXN (IVA Incluido)</span>
            </div>

            <div className="border-t border-gray-100 pt-8 mb-8">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Descripción del Producto</h3>
              <div className="text-gray-600 space-y-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.description || 'Sin descripción detallada.' }} />
            </div>

            <div className="flex gap-4">
              <AddToCartButton productId={product.id} className="flex-1 py-4 rounded bg-orange-500 text-white text-lg font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/30" />
              
              <button className="w-14 h-14 rounded bg-white border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
