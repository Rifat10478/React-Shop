import useCart from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div
      className="
      bg-white
      border
      border-gray-200
      flex
      flex-col
      md:flex-row
      gap-8
      p-6
      hover:shadow-lg
      transition
      "
    >
      {/* Product Image */}

      <div className="md:w-64 flex justify-center items-center">
        <img
          src={product.image}
          alt={product.name}
          className="
          h-56
          object-contain
          "
        />
      </div>

      {/* Product Details */}

      <div className="flex-1">

        <h2
          className="
          text-3xl
          font-semibold
          text-gray-900
          leading-relaxed
          "
        >
          {product.name}
        </h2>

        {/* Rating */}

        <div className="mt-3 flex items-center gap-2">

          <span className="text-yellow-500 text-xl">
            ★★★★★
          </span>

          <span className="text-blue-600 text-sm">
            245 Reviews
          </span>

        </div>

        {/* Price */}

        <h3 className="text-4xl font-bold mt-6">

          ${product.price}

        </h3>

        {/* Seller */}

        <p className="text-gray-600 mt-2">

          Sold by <span className="font-semibold">Amazon</span>

        </p>

        {/* Stock */}

        <p className="text-green-600 font-medium mt-2">

          In Stock

        </p>

        {/* Button */}

        <button
          onClick={() => addToCart(product)}
          className="
          mt-8
          bg-yellow-400
          hover:bg-yellow-500
          px-8
          py-3
          rounded-full
          font-semibold
          transition
          "
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}