"use client";

import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, updateItem, removeItem, isLoading } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  if (isLoading && !cart) {
    return <div className="min-h-[50vh] flex items-center justify-center">Cargando carrito...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z"></path></svg>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Tu carrito está vacío</h2>
        <p className="text-gray-500 mb-8">Parece que aún no has agregado ningún producto de soldadura.</p>
        <Link href="/productos" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition shadow">
          Explorar Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Carrito de Compras</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items List */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
            {cart.items.map((item) => (
              <div key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={`https://ui-avatars.com/api/?name=${item.product.name.charAt(0)}&background=random&color=fff&size=256`} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">
                    <Link href={`/producto/${item.product.slug}`} className="hover:text-blue-900">
                      {item.product.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{item.product.category?.name}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-28">
                      <button onClick={() => updateItem(item.id, Math.max(1, item.quantity - 1))} className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition">-</button>
                      <span className="flex-1 text-center text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateItem(item.id, item.quantity + 1)} className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold transition">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-sm font-semibold text-red-500 hover:text-red-600 transition">Eliminar</button>
                  </div>
                </div>
                <div className="text-xl font-black text-gray-900 sm:ml-auto">
                  ${(item.quantity * Number(item.product.price)).toLocaleString('es-MX', {minimumFractionDigits: 2})}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-28">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">Resumen de Orden</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">${Number(cart.subtotal).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>IVA (16%)</span>
                <span className="font-semibold">${Number(cart.tax).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span className="font-semibold text-green-600">¡Gratis!</span>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-black text-blue-900">${Number(cart.total).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
            </div>

            <button 
              onClick={() => router.push(isAuthenticated ? '/checkout' : '/login?redirect=/checkout')}
              className="w-full py-4 rounded-lg bg-orange-500 text-white text-lg font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/30 flex justify-center items-center gap-2"
            >
              Proceder al Pago
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
