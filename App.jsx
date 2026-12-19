import { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import "./App.css";

export default function App() {
  const [showStore, setShowStore] = useState(false);

  if (showStore) {
    return <ProductList onHome={() => setShowStore(false)} />;
  }

  return (
    <main className="landing-page">
      <div className="landing-overlay">
        <h1>Paradise Nursery</h1>
        <AboutUs />
        <button type="button" onClick={() => setShowStore(true)}>
          Get Started
        </button>
      </div>
    </main>
  );
}
