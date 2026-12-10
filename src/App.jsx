import { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

export default function App() {
  const [view, setView] = useState('home');
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (view === 'plants') {
    return <ProductList onNavigate={setView} />;
  }

  if (view === 'cart') {
    return <CartItem onNavigate={setView} />;
  }

  if (view === 'about') {
    return <AboutUs onNavigate={setView} />;
  }

  return (
    <div>
      <nav className="navbar">
        <span className="navbar-brand">Paradise Nursery</span>
        <div className="navbar-links">
          <button onClick={() => setView('home')}>Home</button>
          <button onClick={() => setView('plants')}>Plants</button>
          <button onClick={() => setView('cart')}>
            🛒 Cart ({totalQuantity})
          </button>
        </div>
      </nav>

      <header className="landing">
        <h1>Welcome to Paradise Nursery</h1>
        <p>
          Beautiful, healthy plants for every home — air purifying, fragrant
          and insect repellent, delivered to your door.
        </p>
        <button onClick={() => setView('plants')}>Get Started</button>
        <button onClick={() => setView('about')}>About Us</button>
      </header>
    </div>
  );
}
