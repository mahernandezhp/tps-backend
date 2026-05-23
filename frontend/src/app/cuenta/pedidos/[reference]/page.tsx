"use client";

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export default function OrderDetailPage({ params }: { params: Promise<{ reference: string }> }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.push('/login');
      } else {
        fetchOrderDetail();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  const fetchOrderDetail = async () => {
    setLoading(true);
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    if (token) {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/storefront/orders/${unwrappedParams.reference}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else {
          setError('No se pudo encontrar el pedido o no tienes acceso.');
        }
      } catch (err) {
        console.error("Failed to fetch order", err);
        setError('Ocurrió un error al cargar el pedido.');
      }
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="min-h-[50vh] flex items-center justify-center">Cargando detalles...</div>;
  }

  if (error || !order) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
        <svg className="w-16 h-16 text-red-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Pedido No Encontrado</h2>
        <p className="text-gray-500 mb-6">{error || 'El pedido que buscas no existe o no pertenece a tu cuenta.'}</p>
        <Link href="/cuenta" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
          Regresar a Mi Cuenta
        </Link>
      </div>
    );
  }

  const subtotal = order.total_amount / 1.16;
  const tax = order.total_amount - subtotal;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado y Navegación */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link href="/cuenta" className="text-blue-600 hover:text-blue-800 transition flex items-center gap-1 text-sm font-medium mb-3">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Volver a mis pedidos
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Pedido #{order.reference}</h1>
            <p className="text-sm text-gray-500">Realizado el {new Date(order.created_at).toLocaleString('es-MX')}</p>
          </div>
          <div>
            <span className={`text-sm font-bold px-3 py-1.5 rounded-full inline-block ${
              order.status === 'pending' ? 'bg-orange-100 text-orange-800' :
              order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
              order.status === 'completed' ? 'bg-green-100 text-green-800' :
              'bg-gray-200 text-gray-800'
            }`}>
              {order.status === 'pending' ? 'Pendiente de Pago' :
               order.status === 'processing' ? 'Procesando' :
               order.status === 'completed' ? 'Completado' :
               order.status === 'cancelled' ? 'Cancelado' : order.status}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Detalles de los productos */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Artículos del Pedido</h2>
            <div className="space-y-4">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex gap-4 py-2">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                     <img 
                        src={`https://ui-avatars.com/api/?name=${item.product_name.charAt(0)}&background=random&color=fff`}
                        alt={item.product_name}
                        className="w-full h-full object-cover"
                      />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 line-clamp-1">{item.product_name}</h3>
                    <p className="text-sm text-gray-500">
                      {item.quantity} x ${Number(item.unit_price).toLocaleString('es-MX', {minimumFractionDigits: 2})}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${Number(item.total).toLocaleString('es-MX', {minimumFractionDigits: 2})}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            {/* Dirección de Envío */}
            <div className="p-6 md:w-1/2 border-b md:border-b-0 md:border-r border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Detalles de Envío</h2>
              {order.address ? (
                <div className="text-sm text-gray-600 space-y-1">
                  <p className="font-medium text-gray-900">{order.address.first_name} {order.address.last_name}</p>
                  <p>{order.address.address1}</p>
                  {order.address.address2 && <p>{order.address.address2}</p>}
                  <p>{order.address.city}, {order.address.state} {order.address.zipcode}</p>
                  <p className="mt-2">Tel: {order.address.phone || 'No especificado'}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">No hay detalles de dirección para este pedido.</p>
              )}
            </div>

            {/* Resumen de pago */}
            <div className="p-6 md:w-1/2 bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Resumen del Pedido</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>IVA (16%)</span>
                  <span>${tax.toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="text-green-600 font-medium">Gratis</span>
                </div>
                <div className="flex justify-between text-gray-600 pt-3 border-t border-gray-200">
                  <span>Método de Pago</span>
                  <span className="uppercase text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    {order.payment_method === 'bank_transfer' ? 'Transferencia' : order.payment_method}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg text-gray-900 pt-2">
                  <span>Total</span>
                  <span>${Number(order.total_amount).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
