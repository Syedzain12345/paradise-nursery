import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert('Checkout is coming soon!');
  };

  const goTo = (view) => {
    if (onNavigate) onNavigate(view);
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <nav className="navbar">
          <span className="navbar-brand">Paradise Nursery</span>
          <div className="navbar-links">
            <button onClick={() => goTo('home')}>Home</button>
            <button onClick={() => goTo('plants')}>Plants</button>
            <button onClick={() => goTo('cart')}>🛒 Cart ({totalQuantity})</button>
          </div>
        </nav>
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <button onClick={() => goTo('plants')}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <span className="navbar-brand">Paradise Nursery</span>
        <div className="navbar-links">
          <button onClick={() => goTo('home')}>Home</button>
          <button onClick={() => goTo('plants')}>Plants</button>
          <button onClick={() => goTo('cart')}>🛒 Cart ({totalQuantity})</button>
        </div>
      </nav>

      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>Unit price: ${item.price}</p>
          <div className="quantity-controls">
            <button onClick={() => handleDecrement(item)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleIncrement(item)}>+</button>
          </div>
          <p>Cost: ${item.price * item.quantity}</p>
          <button onClick={() => handleRemove(item.id)}>Delete</button>
        </div>
      ))}

      <h2>Total: ${totalAmount}</h2>
      <button onClick={handleCheckout}>Checkout</button>
      <button onClick={() => goTo('plants')}>Continue Shopping</button>
    </div>
  );
}
