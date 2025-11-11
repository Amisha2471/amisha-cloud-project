import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { supabase } from '../lib/supabase';
import { ProductCard } from './ProductCard';

interface FavoritesProps {
  onClose?: () => void;
}

export function Favorites({ onClose }: FavoritesProps) {
  const { favorites } = useFavorites();
  const [favoriteProducts, setFavoriteProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavoriteProducts();
  }, [favorites]);

  const fetchFavoriteProducts = async () => {
    setLoading(true);
    try {
      if (favorites.length === 0) {
        setFavoriteProducts([]);
        setLoading(false);
        return;
      }

      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .in('id', favorites);

      if (productsError) throw productsError;

      const { data: flavorsData, error: flavorsError } = await supabase
        .from('product_flavors')
        .select('*');

      if (flavorsError) throw flavorsError;

      const productsWithFlavors = productsData.map(product => ({
        ...product,
        flavors: flavorsData.filter(f => f.product_id === product.id),
      }));

      setFavoriteProducts(productsWithFlavors);
    } catch (error) {
      console.error('Error fetching favorite products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto text-center">
        <p className="text-gray-600">Loading favorites...</p>
      </div>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto text-center">
        <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Favorites Yet</h2>
        <p className="text-gray-600 mb-4">Start adding items to your favorites!</p>
        <button
          onClick={onClose}
          className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Favorites</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {favoriteProducts.map(product => (
          <ProductCard key={product.id} product={product} flavors={product.flavors} />
        ))}
      </div>

      {onClose && (
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
}
