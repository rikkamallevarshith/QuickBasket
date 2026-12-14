
import React from "react";
import "./Home.css";

function Home({ setPage }) {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">🥬 FRESHNESS AT YOUR DOORSTEP</span>

          <h1>
            Fresh Groceries,<br />
            <span>Happy Living!</span>
          </h1>

          <p>
            Shop fresh vegetables and quality non-veg products
            at great prices. Freshness delivered right to your home!
          </p>

          <div className="hero-buttons">
            <button onClick={() => setPage("veg")}>
              🥦 Shop Vegetables
            </button>

            <button
              className="nonveg-btn"
              onClick={() => setPage("nonveg")}
            >
              🍗 Shop Non-Veg
            </button>
          </div>

          <div className="hero-features">
            <span>✓ Fresh Products</span>
            <span>✓ Great Prices</span>
            <span>✓ Easy Shopping</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh vegetables and groceries"
          />
        </div>
      </section>

      <section className="category-section">
        <h2>Shop by Category</h2>
        <p>Choose what you want to shop today</p>

        <div className="category-grid">

          <div className="category-card veg-category">
            <div className="category-image">
              🥦
            </div>
            <h3>Fresh Vegetables</h3>
            <p>Healthy and fresh vegetables for your family.</p>
            <button onClick={() => setPage("veg")}>
              Explore Vegetables →
            </button>
          </div>

          <div className="category-card nonveg-category">
            <div className="category-image">
              🍗
            </div>
            <h3>Fresh Non-Veg</h3>
            <p>Quality chicken, fish, eggs and more.</p>
            <button onClick={() => setPage("nonveg")}>
              Explore Non-Veg →
            </button>
          </div>

        </div>
      </section>

      <section className="benefits-section">
        <div>
          <span>🚚</span>
          <h3>Easy Shopping</h3>
          <p>Shop from the comfort of your home.</p>
        </div>

        <div>
          <span>🥬</span>
          <h3>Fresh Products</h3>
          <p>Fresh grocery choices for your family.</p>
        </div>

        <div>
          <span>💚</span>
          <h3>Happy Customers</h3>
          <p>Your satisfaction is our priority.</p>
        </div>
      </section>

      <footer className="home-footer">
        <h2>🛒 QuickBasket</h2>
        <p>Freshness delivered with love.</p>
        <p>© 2026 QuickBasket. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
