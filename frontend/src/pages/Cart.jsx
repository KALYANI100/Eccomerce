import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config';

const Cart = () => {
  const [cart, setCart] = useState({ items: [] });
  const [toast, setToast] = useState({ message: '', type: '' });

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get(`${API_BASE_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(res.data);
    };
    fetchCart();
  }, []);

  useEffect(() => {
    if (!toast.message) return;
    const timeout = setTimeout(() => setToast({ message: '', type: '' }), 3000);
    return () => clearTimeout(timeout);
  }, [toast]);

  const updateQuantity = async (productId, quantity) => {
    const token = localStorage.getItem('token');
    const res = await axios.put(`${API_BASE_URL}/api/cart/${productId}`, { quantity }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCart(res.data);
  };

  const removeItem = async (productId) => {
    const token = localStorage.getItem('token');
    const res = await axios.delete(`${API_BASE_URL}/api/cart/${productId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCart(res.data);
  };

  const placeOrder = async () => {
    const token = localStorage.getItem('token');
    try {
      await axios.post(`${API_BASE_URL}/api/orders`, { shippingAddress: 'Default Address' }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setToast({ message: 'Order placed successfully', type: 'success' });
      setCart({ items: [] });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to place order', type: 'error' });
    }
  };

  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="container mx-auto p-8 relative">
      {toast.message && (
        <div className={`fixed bottom-4 right-4 z-50 rounded-lg px-4 py-3 text-white shadow-lg ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold">View Cart</h2>
          <p className="text-gray-600">Review your selected items before completing your purchase.</p>
        </div>
        <Link to="/products" className="bg-blue-600 text-white px-4 py-2 rounded inline-block">
          Continue Shopping
        </Link>
      </div>

      {cart.items.length === 0 ? (
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
          <Link to="/products" className="bg-blue-600 text-white px-4 py-2 rounded inline-block">Browse Products</Link>
        </div>
      ) : (
        <>
          {cart.items.map(item => (
            <div key={item.product._id} className="bg-white p-4 rounded shadow mb-4 flex flex-col md:flex-row md:items-center gap-4">
              <img
                src={item.product.image || 'https://via.placeholder.com/80'}
                alt={item.product.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.product.name}</h3>
                <p className="text-gray-500 text-sm line-clamp-2">{item.product.description}</p>
                <p className="text-gray-700 mt-2">${item.product.price.toFixed(2)} x {item.quantity}</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.product._id, Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 p-2 border rounded"
                  min="1"
                />
                <button onClick={() => removeItem(item.product._id)} className="bg-red-600 text-white px-4 py-2 rounded">
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="bg-white p-4 rounded shadow text-right">
            <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
            <button onClick={placeOrder} className="bg-green-600 text-white px-6 py-2 rounded mt-4">
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;