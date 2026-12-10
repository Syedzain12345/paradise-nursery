import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plants = [
  {
    category: 'Air Purifying Plants',
    items: [
      { id: 1, name: 'Snake Plant', price: 25, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=80' },
      { id: 2, name: 'Spider Plant', price: 18, image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80' },
      { id: 3, name: 'Peace Lily', price: 22, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80' },
      { id: 4, name: 'Boston Fern', price: 20, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=400&q=80' },
      { id: 5, name: 'Rubber Plant', price: 28, image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=400&q=80' },
      { id: 6, name: 'Aloe Vera', price: 15, image: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    items: [
      { id: 7, name: 'Lavender', price: 16, image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=400&q=80' },
      { id: 8, name: 'Jasmine', price: 24, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80' },
      { id: 9, name: 'Rosemary', price: 14, image: 'https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=400&q=80' },
      { id: 10, name: 'Mint', price: 12, image: 'https://images.unsplash.com/photo-1463154545680-d59320fd685d?auto=format&fit=crop&w=400&q=80' },
      { id: 11, name: 'Basil', price: 10, image: 'https://images.unsplash.com/photo-1493957988430-a5f2e15f39a3?auto=format&fit=crop&w=400&q=80' },
      { id: 12, name: 'Lemon Balm', price: 13, image: 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    category: 'Insect Repellent Plants',
    items: [
      { id: 13, name: 'Citronella', price: 19, image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=400&q=80' },
      { id: 14, name: 'Marigold', price: 11, image: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=400&q=80' },
      { id: 15, name: 'Catnip', price: 15, image: 'https://images.unsplash.com/photo-1545239705-1564e58b9e4a?auto=format&fit=crop&w=400&q=80' },
      { id: 16, name: 'Lemongrass', price: 17, image: 'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=400&q=80' },
      { id: 17, name: 'Chrysanthemum', price: 21, image: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=400&q=80' },
      { id: 18, name: 'Petunia', price: 12, image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=400&q=80' },
    ],
  },
];

export default function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const goTo = (view) => {
    if (onNavigate) onNavigate(view);
  };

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

      <h1>Our Plants</h1>

      {plants.map((group) => (
        <section key={group.category}>
          <h2>{group.category}</h2>
          <div className="plant-grid">
            {group.items.map((plant) => (
              <div key={plant.id} className="plant-card">
                <img src={plant.image} alt={plant.name} />
                <h3>{plant.name}</h3>
                <p>${plant.price}</p>
                <button
                  onClick={() => handleAddToCart(plant)}
                  disabled={isInCart(plant.id)}
                >
                  {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
