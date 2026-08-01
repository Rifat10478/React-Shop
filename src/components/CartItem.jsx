import useCart from "../hooks/useCart";

export default function CartItem({ item }) {
  const { increase, decrease, removeFromCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md p-5 flex flex-col md:flex-row gap-6">

      {/* Product Image */}

      <div className="w-full md:w-40 flex justify-center">
        <img
          src={item.image}
          alt={item.name}
          className="h-32 object-contain"
        />
      </div>

      {/* Product Details */}

      <div className="flex-1">

        <h2 className="text-xl font-semibold">
          {item.name}
        </h2>

        <p className="text-green-600 mt-2">
          In Stock
        </p>

        <p className="text-gray-500">
          Eligible for FREE Shipping
        </p>

        <div className="flex items-center gap-3 mt-5">

          <button
            onClick={() => decrease(item.id)}
            className="w-9 h-9 rounded border hover:bg-gray-100"
          >
            -
          </button>

          <span className="font-bold text-lg">
            {item.quantity}
          </span>

          <button
            onClick={() => increase(item.id)}
            className="w-9 h-9 rounded border hover:bg-gray-100"
          >
            +
          </button>

          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-5 text-red-500 hover:text-red-700"
          >
            Delete
          </button>

        </div>

      </div>

      {/* Price */}

      <div className="text-right">

        <h2 className="text-2xl font-bold">
          ${item.price}
        </h2>

      </div>

    </div>
  );
}