import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [cartProductIds, setCartProductIds] = useState([]);
  const [toast, setToast] = useState({ message: '', type: '' });

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(res.data);
    };

    const fetchCart = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE_URL}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCartProductIds(res.data.items.map(item => item.product._id));
      } catch (err) {
        console.error('Could not fetch cart items', err);
      }
    };

    fetchProducts();
    fetchCart();
  }, []);

  useEffect(() => {
    if (!toast.message) return;
    const timeout = setTimeout(() => setToast({ message: '', type: '' }), 3000);
    return () => clearTimeout(timeout);
  }, [toast]);

  const addToCart = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setToast({ message: 'Please login first to add items to cart.', type: 'error' });
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/api/cart`, { productId, quantity: 1 }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartProductIds(prev => [...new Set([...prev, productId])]);
      setToast({ message: 'Added to cart', type: 'success' });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to add item to cart.', type: 'error' });
    }
  };

  return (
    <div className="container mx-auto p-8 relative">
      {toast.message && (
        <div className={`fixed bottom-4 right-4 z-50 rounded-lg px-4 py-3 text-white shadow-lg ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(product => (
          <div key={product._id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <Link to={`/product/${product._id}`} className="block mb-4 overflow-hidden rounded">
              <img src={product.image || 'https://via.placeholder.com/150'} alt={product.name} className="w-full h-48 object-cover" />
            </Link>
            <div className="mb-4">
              <Link to={`/product/${product._id}`} className="block hover:text-blue-600">
                <h3 className="text-lg font-bold">{product.name}</h3>
              </Link>
              <p className="text-gray-600 mt-2 line-clamp-2">{product.description}</p>
              <p className="text-xl font-bold mt-3">${product.price.toFixed(2)}</p>
            </div>
            <button
              onClick={() => !cartProductIds.includes(product._id) && addToCart(product._id)}
              className={`${cartProductIds.includes(product._id) ? 'bg-green-600' : 'bg-blue-600'} text-white px-4 py-2 rounded w-full`}
              disabled={cartProductIds.includes(product._id)}
            >
              {cartProductIds.includes(product._id) ? 'Already added to cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;