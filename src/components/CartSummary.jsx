import useCart from "../hooks/useCart";
import calculateTotal from "../utils/calculateTotal";

export default function CartSummary() {

  const { cart } = useCart();

  const subtotal = calculateTotal(cart);
  const shipping = subtotal > 0 ? 20 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  return (

    <div className="bg-white rounded-lg shadow-md p-6 sticky top-5">

      <h2 className="text-2xl font-bold mb-5">
        Order Summary
      </h2>

      <div className="flex justify-between mb-3">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between mb-3">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="flex justify-between mb-3">
        <span>Tax</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      <hr className="my-5" />

      <div className="flex justify-between text-xl font-bold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <input
        type="text"
        placeholder="Promo Code"
        className="
        w-full
        mt-6
        border
        rounded-md
        p-3
        "
      />

      <button
        className="
        w-full
        mt-4
        bg-purple-600
        hover:bg-purple-700
        text-white
        rounded-md
        py-3
        "
      >
        Apply Promo
      </button>

      <button
        className="
        w-full
        mt-4
        bg-yellow-400
        hover:bg-yellow-500
        rounded-md
        py-3
        font-bold
        "
      >
        Proceed to Checkout
      </button>

    </div>

  );

}