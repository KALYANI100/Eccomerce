import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      const token = localStorage.getItem('token');
      setUser(token ? { name: 'User' } : null);
    };

    updateUser();
    window.addEventListener('authChanged', updateUser);
    return () => window.removeEventListener('authChanged', updateUser);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('authChanged'));
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-3">
        <Link to="/" className="text-2xl font-bold">E-Commerce</Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/cart" className="hover:underline">Cart</Link>
          <Link to="/cart" className="hover:underline">View Cart</Link>
          {user ? (
            <>
              <Link to="/orders" className="hover:underline">Orders</Link>
              <button onClick={logout} className="hover:underline">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;