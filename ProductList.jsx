import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

const CATEGORIES = [
  {
    title: "Air Purifying Plants",
    plants: Array.from({ length: 6 }, (_, i) => ({
      name: `Air Plant ${i + 1}`,
      price: 15 + i * 2,
      image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=400",
    })),
  },
  {
    title: "Aromatic Fragrant Plants",
    plants: Array.from({ length: 6 }, (_, i) => ({
      name: `Aromatic Plant ${i + 1}`,
      price: 18 + i * 2,
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400",
    })),
  },
  {
    title: "Low Maintenance Plants",
    plants: Array.from({ length: 6 }, (_, i) => ({
      name: `Hardy Plant ${i + 1}`,
      price: 12 + i * 2,
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400",
    })),
  },
];

export default function ProductList({ onHome }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <nav>
        <button type="button" onClick={onHome}>Home</button>
        <button type="button" onClick={() => setShowCart(false)}>Plants</button>
        <button type="button" onClick={() => setShowCart(true)}>Cart ({totalCount})</button>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        CATEGORIES.map((category) => (
          <section key={category.title}>
            <h2>{category.title}</h2>
            <div className="plant-grid">
              {category.plants.map((plant) => {
                const inCart = cartItems.some((item) => item.name === plant.name);
                return (
                  <article key={plant.name}>
                    <img src={plant.image} alt={plant.name} width="120" />
                    <h3>{plant.name}</h3>
                    <p>${plant.price}</p>
                    <button
                      type="button"
                      disabled={inCart}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {inCart ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
