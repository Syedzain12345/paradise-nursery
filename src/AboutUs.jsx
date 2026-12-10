export default function AboutUs({ onNavigate }) {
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
          <button onClick={() => goTo('cart')}>🛒 Cart</button>
        </div>
      </nav>
      <h1>About Us</h1>
      <p>
        Paradise Nursery is a family-run plant shop with a simple mission: to
        help everyone bring a little more green into their home. We grow and
        care for every plant ourselves, from hardy snake plants to fragrant
        lavender, so that what arrives at your door is healthy and ready to
        thrive.
      </p>
      <p>
        Whether you are a first-time plant owner or a lifelong collector, our
        team is here to help you choose the right plant, learn how to care for
        it, and keep it growing for years to come.
      </p>
    </div>
  );
}
