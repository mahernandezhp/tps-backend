"use client";

import { useCartStore } from '@/store/useCartStore';
import { useState } from 'react';

interface Props {
  productId: number;
  className?: string;
  label?: string;
}

export default function AddToCartButton({ productId, className = "", label = "Añadir al Carrito" }: Props) {
  const { addItem } = useCartStore();
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    await addItem(productId, 1);
    setLoading(false);
  };

  return (
    <button 
      onClick={handleAdd}
      disabled={loading}
      className={`w-full py-2 rounded bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? 'Agregando...' : label}
    </button>
  );
}
