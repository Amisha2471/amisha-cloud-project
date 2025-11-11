import React, { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useAuth } from '../contexts/AuthContext';

interface ProductCardProps {
  product: any;
  flavors: any[];
}

export function ProductCard({ product, flavors }: ProductCardProps) {
  const [selectedFlavor, setSelectedFlavor] = useState(flavors[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { user } = useAuth();

  const currentFlavor = flavors.find(f => f.id === selectedFlavor);
  const price = (product.base_price + (currentFlavor?.price_adjustment || 0));

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please sign in to add items to cart');
      return;
    }

    setLoading(true);
    try {
      await addToCart(product.id, selectedFlavor, quantity);
      alert('Added to cart!');
      setQuantity(1);
    } catch (error) {
      alert('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      alert('Please sign in to add favorites');
      return;
    }

    try {
      await toggleFavorite(product.id, selectedFlavor);
    } catch (error) {
      alert('Failed to toggle favorite');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-64 bg-gray-200 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <button
          onClick={handleToggleFavorite}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            isFavorite(product.id)
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 hover:bg-white text-gray-600'
          }`}
        >
          <Heart className="w-5 h-5" fill={isFavorite(product.id) ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3">{product.description}</p>

        <div className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Flavor:</label>
          <select
            value={selectedFlavor}
            onChange={(e) => setSelectedFlavor(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-rose-500"
          >
            {flavors.map(flavor => (
              <option key={flavor.id} value={flavor.id}>
                {flavor.flavor_name} {flavor.price_adjustment > 0 ? `(+₹${flavor.price_adjustment})` : flavor.price_adjustment < 0 ? `(-₹${Math.abs(flavor.price_adjustment)})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-rose-500">₹{price}</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
            >
              -
            </button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={loading}
          className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          {loading ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
