import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [expandedOrders, setExpandedOrders] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get(`${API_BASE_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  const toggleOrder = (orderId) => {
    setExpandedOrders(prev => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600">No orders yet. Start by adding items to your cart and placing an order.</p>
        </div>
      ) : (
        orders.map(order => (
          <div key={order._id} className="bg-white p-6 rounded shadow mb-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <p className="text-sm text-gray-500">Order ID: {order._id}</p>
                <p className="text-lg font-bold mt-1">Total: ${order.total.toFixed(2)}</p>
                <p className="text-sm text-gray-600">Status: {order.status}</p>
                <p className="text-sm text-gray-600">Items: {order.items.length}</p>
                <p className="text-sm text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <button
                onClick={() => toggleOrder(order._id)}
                className="bg-blue-600 text-white px-4 py-2 rounded self-start"
              >
                {expandedOrders[order._id] ? 'Hide Details' : 'View Order'}
              </button>
            </div>

            {expandedOrders[order._id] && (
              <div className="mt-6 space-y-4">
                {order.items.map(item => (
                  <div key={item.product._id || item.product} className="flex items-center gap-4 bg-gray-50 p-4 rounded">
                    <img
                      src={item.product?.image || 'https://via.placeholder.com/80'}
                      alt={item.product?.name || 'Product'}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{item.product?.name || 'Product name'}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      <p className="text-sm text-gray-700">Price: ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;