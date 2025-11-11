import React, { useState } from 'react';
import { Trash2, ShoppingCart as CartIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface ShoppingCartProps {
  onClose?: () => void;
}

export function ShoppingCart({ onClose }: ShoppingCartProps) {
  const { cartItems, removeFromCart, updateCartQuantity, getTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const total = getTotal();

  const handleCheckout = async () => {
    if (!user || cartItems.length === 0) return;

    setLoading(true);
    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_price: total,
          status: 'pending',
        })
        .select()
        .maybeSingle();

      if (orderError) throw orderError;

      const orderItemsData = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.product_id,
        flavor_id: item.flavor_id,
        quantity: item.quantity,
        price_at_purchase: (item.product?.base_price || 0) + (item.flavor?.price_adjustment || 0),
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsData);

      if (itemsError) throw itemsError;

      await clearCart();
      alert('Order placed successfully!');
      onClose?.();
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto text-center">
        <CartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-600">Add some delicious items to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h2>

      <div className="space-y-4 mb-6">
        {cartItems.map(item => {
          const price = (item.product?.base_price || 0) + (item.flavor?.price_adjustment || 0);
          const itemTotal = price * item.quantity;

          return (
            <div key={item.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.product?.name}</h3>
                <p className="text-sm text-gray-600">{item.flavor?.flavor_name}</p>
                <p className="text-sm text-gray-600">₹{price} each</p>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                  >
                    +
                  </button>
                </div>

                <div className="text-right w-24">
                  <p className="font-bold text-rose-500">₹{itemTotal}</p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t-2 border-gray-200 pt-4">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-bold text-gray-900">Total:</span>
          <span className="text-3xl font-bold text-rose-500">₹{total}</span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleCheckout}
            disabled={loading || cartItems.length === 0}
            className="flex-1 bg-rose-500 hover:bg-rose-600 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            {loading ? 'Processing...' : 'Checkout'}
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
