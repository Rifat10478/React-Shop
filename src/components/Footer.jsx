export default function Footer() {
  return (
    <footer className="bg-[#131921] text-gray-300 mt-16">

      <div className="max-w-7xl mx-auto py-12 px-6 grid md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-white">
            ShopCart
          </h2>

          <p className="mt-4">
            Your trusted online shopping destination.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">
            Shop
          </h3>

          <ul className="space-y-2">
            <li>Electronics</li>
            <li>Laptops</li>
            <li>Accessories</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">
            Company
          </h3>

          <ul className="space-y-2">
            <li>About</li>
            <li>Contact</li>
            <li>Support</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">
            Follow Us
          </h3>

          <ul className="space-y-2">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-5 text-sm">
        © 2026 ShopCart. All rights reserved.
      </div>

    </footer>
  );
}