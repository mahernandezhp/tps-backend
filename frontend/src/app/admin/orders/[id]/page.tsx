"use client";

import { useEffect, useState, use } from 'react';
import Link from 'next/link';

export default function AdminOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    
    if (!token) {
      window.location.href = '/login';
      return;
    }

    fetch(`http://127.0.0.1:8000/api/admin/orders/${unwrappedParams.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => {
        if (!res.ok) throw new Error('No autorizado');
        return res.json();
      })
      .then(data => {
        setOrder(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Acceso denegado o pedido no encontrado');
        setLoading(false);
      });
  }, [unwrappedParams.id]);

  const handleStatusChange = async (newStatus: string) => {
    setUpdating(true);
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/admin/orders/${unwrappedParams.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        const data = await res.json();
        setOrder({ ...order, status: data.order.status });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdating(false);
    }
  };

  if (loading || !order) {
    return <div className="min-h-[50vh] flex justify-center items-center">Cargando detalle del pedido...</div>;
  }

  const getStatusBadge = (status: string) => {
    const statuses: any = {
      pending: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Pendiente' },
      processing: { color: 'bg-blue-100 text-blue-800 border-blue-200', label: 'En Proceso' },
      completed: { color: 'bg-green-100 text-green-800 border-green-200', label: 'Completado' },
      cancelled: { color: 'bg-red-100 text-red-800 border-red-200', label: 'Cancelado' }
    };
    const s = statuses[status] || statuses.pending;
    return <span className={`px-3 py-1 inline-flex text-sm leading-5 font-bold rounded-full border ${s.color}`}>{s.label}</span>;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders" className="text-gray-500 hover:text-blue-600 transition flex items-center gap-1 font-semibold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            Volver
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900">Pedido #{order.reference}</h1>
          {getStatusBadge(order.status)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Order Items */}
          <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900">Productos Comprados</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {order.items.map((item: any) => (
                <div key={item.id} className="p-6 flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded flex-shrink-0">
                     <img src={`https://ui-avatars.com/api/?name=${item.product_name.charAt(0)}&background=random&color=fff&size=128`} alt={item.product_name} className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{item.product_name}</h3>
                    <p className="text-sm text-gray-500">SKU: {item.product?.sku || 'N/A'}</p>
                  </div>
                  <div className="text-center px-4">
                    <p className="text-xs text-gray-500 font-semibold uppercase">Cant.</p>
                    <p className="font-bold">{item.quantity}</p>
                  </div>
                  <div className="text-right pl-4">
                    <p className="text-xs text-gray-500 font-semibold uppercase">Total</p>
                    <p className="font-black text-gray-900">${Number(item.total).toLocaleString('es-MX', {minimumFractionDigits: 2})}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 p-6 border-t border-gray-200 flex justify-end">
              <div className="w-64 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal (aprox):</span>
                  <span className="font-bold">${(Number(order.total_amount) / 1.16).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>IVA (16%):</span>
                  <span className="font-bold">${(Number(order.total_amount) - (Number(order.total_amount) / 1.16)).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between text-lg border-t border-gray-200 pt-3">
                  <span className="font-bold text-gray-900">Total:</span>
                  <span className="font-black text-blue-900">${Number(order.total_amount).toLocaleString('es-MX', {minimumFractionDigits: 2})}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-bold text-gray-900">Datos del Cliente</h2>
              </div>
              <div className="p-6">
                <p className="font-bold text-gray-900">{order.user ? order.user.name : 'Usuario Invitado'}</p>
                <p className="text-gray-600">{order.user ? order.user.email : 'Sin cuenta registrada'}</p>
                <p className="text-gray-600 mt-4 text-sm font-semibold">Fecha de compra:</p>
                <p className="text-gray-900">{new Date(order.created_at).toLocaleString('es-MX')}</p>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-bold text-gray-900">Dirección de Envío</h2>
              </div>
              <div className="p-6">
                {order.address ? (
                  <>
                    <p className="font-bold text-gray-900">{order.address.first_name} {order.address.last_name}</p>
                    <p className="text-gray-600 mt-1">{order.address.address1}</p>
                    {order.address.address2 && <p className="text-gray-600">{order.address.address2}</p>}
                    <p className="text-gray-600">{order.address.city}, {order.address.state} {order.address.zipcode}</p>
                    {order.address.phone && <p className="text-gray-600 mt-2">Tel: {order.address.phone}</p>}
                  </>
                ) : (
                  <p className="text-gray-500 italic">No se proporcionó dirección.</p>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Actions */}
        <div className="space-y-8">
          <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden sticky top-28">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900">Acciones</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm font-semibold text-gray-600 mb-2">Cambiar estado del pedido:</p>
              
              <button 
                disabled={updating || order.status === 'pending'}
                onClick={() => handleStatusChange('pending')}
                className={`w-full py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                Pendiente de Pago
              </button>
              
              <button 
                disabled={updating || order.status === 'processing'}
                onClick={() => handleStatusChange('processing')}
                className={`w-full py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${order.status === 'processing' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                En Proceso (Pagado)
              </button>

              <button 
                disabled={updating || order.status === 'completed'}
                onClick={() => handleStatusChange('completed')}
                className={`w-full py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${order.status === 'completed' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                Completado (Enviado)
              </button>

              <div className="pt-4 border-t border-gray-200 mt-4">
                <button 
                  disabled={updating || order.status === 'cancelled'}
                  onClick={() => handleStatusChange('cancelled')}
                  className={`w-full py-2.5 rounded font-bold transition flex items-center justify-center gap-2 ${order.status === 'cancelled' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-white border border-red-300 text-red-600 hover:bg-red-50'}`}
                >
                  Cancelar Pedido
                </button>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
