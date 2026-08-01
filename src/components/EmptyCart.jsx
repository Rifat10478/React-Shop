import { Link } from "react-router-dom";

export default function EmptyCart() {
  return (

    <div className="min-h-[70vh] flex justify-center items-center">

      <div className="bg-white p-10 rounded-xl shadow text-center">

        <h2 className="text-4xl mb-4">
          🛒
        </h2>

        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Looks like you haven't added anything yet.
        </p>

        <Link
          to="/"
          className="
          inline-block
          mt-6
          bg-yellow-400
          hover:bg-yellow-500
          px-6
          py-3
          rounded-md
          font-semibold
          "
        >
          Continue Shopping
        </Link>

      </div>

    </div>

  );
}