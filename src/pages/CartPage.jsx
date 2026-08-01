import useCart from "../hooks/useCart";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import EmptyCart from "../components/EmptyCart";

export default function CartPage() {

  const { cart } = useCart();

  if (cart.length === 0) {
    return <EmptyCart />;
  }

  return (

    <div className="bg-[#eaeded] min-h-screen py-8">

      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left */}

          <div className="lg:col-span-2 space-y-5">

            {cart.map(item => (

              <CartItem
                key={item.id}
                item={item}
              />

            ))}

          </div>

          {/* Right */}

          <CartSummary />

        </div>

      </div>

    </div>

  );

}