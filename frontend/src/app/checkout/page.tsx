"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import Cookies from 'js-cookie';

export default function CheckoutPage() {
  const { cart, clearCart, initCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  const [address, setAddress] = useState({
    first_name: '', last_name: '', phone: '',
    address1: '', address2: '', city: '', state: '', zipcode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('transferencia');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle address changes
  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({...address, [e.target.name]: e.target.value});
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const token = Cookies.get('tps_token');
    const sessionId = Cookies.get('tps_session_id');

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Cart-Session': sessionId || ''
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const res = await fetch('http://127.0.0.1:8000/api/storefront/checkout', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          address,
          payment_method: paymentMethod
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al procesar la orden');
      }

      // Success
      clearCart();
      
      if (paymentMethod === 'tarjeta') {
        setLoading(true);
        const mpRes = await fetch(`http://127.0.0.1:8000/api/storefront/payment/mercadopago/${data.order.id}`, {
          method: 'POST',
          headers
        });
        const mpData = await mpRes.json();
        if (mpData.sandbox_init_point) {
          window.location.href = mpData.sandbox_init_point;
          return;
        }
      }

      router.push(`/cuenta?order=${data.order.reference}`);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    return <div className="p-20 text-center">Tu carrito está vacío. Redirigiendo...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
      
      <form onSubmit={handleCheckout} className="flex flex-col lg:flex-row gap-12">
        {/* Checkout Form */}
        <div className="lg:w-2/3 space-y-8">
          
          {/* Section 1: Address */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm">1</span>
              Dirección de Envío
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input required type="text" name="first_name" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Apellido</label>
                <input required type="text" name="last_name" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Calle y Número</label>
                <input required type="text" name="address1" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ciudad</label>
                <input required type="text" name="city" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Estado / Provincia</label>
                <input required type="text" name="state" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Código Postal</label>
                <input required type="text" name="zipcode" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Teléfono (Opcional)</label>
                <input type="text" name="phone" onChange={handleAddressChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border" />
              </div>
            </div>
          </div>

          {/* Section 2: Payment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm">2</span>
              Método de Pago
            </h2>
            <div className="space-y-4">
              <label className="flex items-center p-4 border border-blue-500 bg-blue-50 rounded-lg cursor-pointer transition">
                <input type="radio" name="payment" value="transferencia" checked={paymentMethod === 'transferencia'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300" />
                <span className="ml-3 font-semibold text-gray-900">Transferencia Bancaria / Depósito</span>
              </label>
              <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                <input type="radio" name="payment" value="tarjeta" checked={paymentMethod === 'tarjeta'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300" />
                <span className="ml-3 font-semibold text-gray-900 flex items-center gap-2">
                  Tarjeta de Crédito / Débito 
                  <span className="bg-blue-100 text-blue-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">MercadoPago</span>
                </span>
              </label>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-lg font-bold">
              {error}
            </div>
          )}

        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-28">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">Tu Pedido</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {cart.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 truncate pr-4">{item.quantity}x {item.product.name}</span>
                  <span className="font-semibold text-gray-900">${(item.quantity * Number(item.product.price)).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">${Number(cart.subtotal).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>IVA (16%)</span>
                <span className="font-semibold">${Number(cart.tax).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Envío</span>
                <span className="font-semibold text-green-600">Gratis</span>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-black text-blue-900">${Number(cart.total).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-lg bg-orange-500 text-white text-lg font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/30 disabled:opacity-50"
            >
              {loading ? 'Procesando...' : 'Confirmar Pedido'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
