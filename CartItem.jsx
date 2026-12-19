import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

export default function CartItem({ onContinueShopping }) {
  const [checkoutMsg, setCheckoutMsg] = useState("");
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section>
      <h2>Shopping Cart</h2>
      <p>Total Cart Amount: ${totalAmount}</p>
      {items.map((item) => (
        <div key={item.name}>
          <img src={item.image} alt={item.name} width="80" />
          <span>{item.name}</span>
          <span>Unit Price: ${item.price}</span>
          <span>Subtotal: ${item.price * item.quantity}</span>
          <button
            type="button"
            onClick={() =>
              dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
            }
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            type="button"
            onClick={() =>
              dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
            }
          >
            +
          </button>
          <button type="button" onClick={() => dispatch(removeItem(item.name))}>
            Delete
          </button>
        </div>
      ))}
      <button type="button" onClick={onContinueShopping}>
        Continue Shopping
      </button>
      <button type="button" onClick={() => setCheckoutMsg("Coming Soon")}>
        Checkout
      </button>
      {checkoutMsg && <p>{checkoutMsg}</p>}
    </section>
  );
}
