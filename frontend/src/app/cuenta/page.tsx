"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

function AccountContent() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const newOrderRef = searchParams.get('order');

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pedidos');
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    first_name: '', last_name: '', address1: '', address2: '', city: '', state: '', zipcode: '', phone: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        router.push('/login');
      } else {
        setLoading(false);
        if (activeTab === 'pedidos' && orders.length === 0) fetchOrders();
        if (activeTab === 'direcciones' && addresses.length === 0) fetchAddresses();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, router, activeTab]);

  const fetchOrders = async () => {
    setOrdersLoading(true);
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    if (token) {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/storefront/orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error("Failed to fetch orders", err);
      }
    }
    setOrdersLoading(false);
  };

  const fetchAddresses = async () => {
    setAddressesLoading(true);
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    if (token) {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/storefront/addresses', { headers: { 'Authorization': `Bearer ${token}` } });
        if (res.ok) setAddresses(await res.json());
      } catch (err) { console.error("Failed to fetch addresses", err); }
    }
    setAddressesLoading(false);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    if (token) {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/storefront/addresses', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(newAddress)
        });
        if (res.ok) {
          fetchAddresses();
          setShowAddressModal(false);
          setNewAddress({ first_name: '', last_name: '', address1: '', address2: '', city: '', state: '', zipcode: '', phone: '' });
        }
      } catch (err) { console.error("Failed to save address", err); }
    }
  };

  const handleDeleteAddress = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta dirección?')) return;
    const token = document.cookie.split('; ').find(row => row.startsWith('tps_token='))?.split('=')[1];
    if (token) {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/storefront/addresses/${id}`, {
          method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchAddresses();
      } catch (err) { console.error("Failed to delete address", err); }
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) {
    return <div className="min-h-[50vh] flex items-center justify-center">Cargando...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner de éxito al crear pedido */}
        {newOrderRef && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r shadow-sm flex items-start">
            <svg className="h-5 w-5 text-green-500 mt-0.5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="text-sm font-bold text-green-800">¡Pedido #{newOrderRef} confirmado exitosamente!</h3>
              <p className="mt-1 text-sm text-green-700">Hemos recibido tu pedido. Enviaremos los detalles a tu correo electrónico.</p>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar / Menú de Cuenta */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-28">
              <div className="p-6 border-b border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center font-bold text-lg uppercase">
                  {user?.name?.substring(0,2)}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 truncate">{user?.name}</h2>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
              </div>
              <nav className="p-2">
                <button 
                  onClick={() => setActiveTab('pedidos')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'pedidos' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                  Mis Pedidos
                </button>
                <button 
                  onClick={() => setActiveTab('perfil')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'perfil' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  Mi Perfil
                </button>
                <button 
                  onClick={() => setActiveTab('direcciones')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'direcciones' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  Mis Direcciones
                </button>
                <hr className="my-2 border-gray-100" />
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                  Cerrar Sesión
                </button>
              </nav>
            </div>
          </div>

          {/* Contenido Principal */}
          <div className="w-full lg:w-3/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 min-h-[500px]">
              
              {activeTab === 'pedidos' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Historial de Pedidos</h2>
                  
                  {ordersLoading ? (
                    <div className="text-center py-10 text-gray-500">Cargando pedidos...</div>
                  ) : orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order: any) => (
                        <div key={order.id} className="border border-gray-200 rounded-lg p-5 flex flex-col sm:flex-row justify-between items-center bg-gray-50 hover:bg-gray-100 transition">
                          <div>
                            <span className={`text-xs font-bold px-2 py-1 rounded mb-2 inline-block ${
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
                            <h3 className="font-bold text-gray-900 text-lg">Pedido #{order.reference}</h3>
                            <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()} - ${Number(order.total_amount).toLocaleString('es-MX', {minimumFractionDigits:2})}</p>
                          </div>
                          <button onClick={() => router.push(`/cuenta/pedidos/${order.reference}`)} className="mt-4 sm:mt-0 text-blue-600 font-bold hover:text-blue-800 transition px-4 py-2 border border-blue-200 rounded bg-white shadow-sm">
                            Ver Detalles
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
                      <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">Aún no tienes pedidos</h3>
                      <p className="text-gray-500 font-medium mb-6">Cuando realices tu primera compra, aparecerá aquí.</p>
                      <button onClick={() => router.push('/productos')} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">Empezar a comprar</button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'perfil' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Mi Perfil</h2>
                  <div className="max-w-md space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                      <input type="text" readOnly value={user?.name || ''} className="w-full border border-gray-300 rounded px-4 py-2 bg-gray-50 text-gray-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                      <input type="email" readOnly value={user?.email || ''} className="w-full border border-gray-300 rounded px-4 py-2 bg-gray-50 text-gray-600" />
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition mt-4 opacity-50 cursor-not-allowed">Guardar Cambios</button>
                    <p className="text-xs text-gray-400 mt-2">* La edición de perfil estará disponible pronto.</p>
                  </div>
                </div>
              )}

              {activeTab === 'direcciones' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Mis Direcciones</h2>
                    <button onClick={() => setShowAddressModal(true)} className="bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold px-4 py-2 rounded-lg text-sm transition">
                      + Nueva Dirección
                    </button>
                  </div>
                  
                  {addressesLoading ? (
                    <div className="text-center py-10 text-gray-500">Cargando direcciones...</div>
                  ) : addresses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {addresses.map((addr: any) => (
                        <div key={addr.id} className="border border-gray-200 rounded-lg p-5 bg-white relative hover:shadow-md transition">
                          <button onClick={() => handleDeleteAddress(addr.id)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                          </button>
                          <h3 className="font-bold text-gray-900 mb-2">{addr.first_name} {addr.last_name}</h3>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>{addr.address1}</p>
                            {addr.address2 && <p>{addr.address2}</p>}
                            <p>{addr.city}, {addr.state} {addr.zipcode}</p>
                            <p className="pt-2 text-xs text-gray-500">Tel: {addr.phone || 'N/A'}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
                      <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">Aún no tienes direcciones</h3>
                      <p className="text-gray-500 font-medium mb-6">Agrega una dirección para facilitar tus futuras compras.</p>
                      <button onClick={() => setShowAddressModal(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">Agregar Dirección</button>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* Modal de Nueva Dirección */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white">
              <h3 className="text-lg font-bold text-gray-900">Agregar Nueva Dirección</h3>
              <button onClick={() => setShowAddressModal(false)} className="text-gray-400 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            <form onSubmit={handleSaveAddress} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                  <input type="text" required value={newAddress.first_name} onChange={e => setNewAddress({...newAddress, first_name: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Apellidos</label>
                  <input type="text" required value={newAddress.last_name} onChange={e => setNewAddress({...newAddress, last_name: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Calle y Número</label>
                <input type="text" required value={newAddress.address1} onChange={e => setNewAddress({...newAddress, address1: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interior, Colonia (Opcional)</label>
                <input type="text" value={newAddress.address2} onChange={e => setNewAddress({...newAddress, address2: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                  <input type="text" required value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                  <input type="text" required value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Código Postal</label>
                  <input type="text" required value={newAddress.zipcode} onChange={e => setNewAddress({...newAddress, zipcode: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input type="text" value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value})} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 border p-2" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button type="button" onClick={() => setShowAddressModal(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition">Cancelar</button>
                <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition">Guardar Dirección</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center">Cargando cuenta...</div>}>
      <AccountContent />
    </Suspense>
  );
}
