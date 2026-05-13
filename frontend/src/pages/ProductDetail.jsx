import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`${API_BASE_URL}/api/products/${id}`);
      setProduct(res.data);
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login first');
    await axios.post(`${API_BASE_URL}/api/cart`, { productId: id, quantity: 1 }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Added to cart');
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-8">
      <div className="bg-white p-8 rounded shadow max-w-2xl mx-auto">
        <img src={product.image || 'https://via.placeholder.com/300'} alt={product.name} className="w-full h-64 object-cover mb-4" />
        <h2 className="text-2xl font-bold">{product.name}</h2>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-xl font-bold mb-4">${product.price}</p>
        <button onClick={addToCart} className="bg-blue-600 text-white px-6 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;