import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import logo from "../assets/logo.png";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <header className="bg-[#131921] text-white shadow-md">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-4 gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-10 object-contain"
          />
        </Link>

        {/* Delivery */}
        <div className="hidden lg:flex items-center gap-2 cursor-pointer hover:border border-white px-2 py-1 rounded">
          <span className="text-xl">📍</span>

          <div className="leading-4">
            <p className="text-xs text-gray-300">
              Deliver to
            </p>

            <p className="font-semibold">
              Bangladesh
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1">
          <div className="flex">

            <input
              type="text"
              placeholder="Search Amazon"
              className="
              w-full
              h-11
              px-4
              text-black
              bg-white
              rounded-l-md
              outline-none
              "
            />

            <button
              className="
              bg-[#febd69]
              hover:bg-[#f3a847]
              w-14
              rounded-r-md
              text-black
              text-xl
              "
            >
              🔍
            </button>

          </div>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-8">

          <div className="cursor-pointer hover:border border-white px-2 py-1 rounded">
            <p className="text-xs">
              Hello, Sign in
            </p>

            <h3 className="font-bold text-sm">
              Account & Lists
            </h3>
          </div>

          <div className="cursor-pointer hover:border border-white px-2 py-1 rounded">
            <p className="text-xs">
              Returns
            </p>

            <h3 className="font-bold text-sm">
              & Orders
            </h3>
          </div>

          <Link
            to="/cart"
            className="relative flex items-center gap-2 hover:border border-white px-2 py-1 rounded"
          >
            <div className="relative">

              <span className="text-3xl">
                🛒
              </span>

              <span
                className="
                absolute
                -top-2
                -right-2
                bg-orange-500
                text-white
                text-xs
                w-5
                h-5
                rounded-full
                flex
                items-center
                justify-center
                "
              >
                {cart.length}
              </span>

            </div>

            <span className="font-bold">
              Cart
            </span>

          </Link>

        </div>

      </div>
    </header>
  );
}