import "./App.css";
function App() {
  return (
    <div>
      <h1>Welcome to Atithi</h1>
      <p>Smart Restaurant & Cafe Management System</p>

      <nav>
        <a href="/">Home</a> |{" "}
        <a href="#features">Features</a> |{" "}
        <a href="#about">About</a>
      </nav>

      <section>
        <h2>Manage Your Restaurant Smarter</h2>
        <p>
          Manage tables, digital menus, customer orders,
          kitchen operations and billing in one place.
        </p>

        <button>Get Started</button>
      </section>

      <section id="features">
        <h2>Our Features</h2>
        <ul>
          <li>QR Code Digital Menu</li>
          <li>Online Table Ordering</li>
          <li>Kitchen Order Management</li>
          <li>Smart Billing</li>
          <li>AI Business Insights</li>
        </ul>
      </section>

      <footer>
        <p>© 2026 Atithi. Smart Dining, Simplified.</p>
      </footer>
    </div>
  );
}

export default App;
