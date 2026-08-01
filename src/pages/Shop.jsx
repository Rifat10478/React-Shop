import { useState } from "react";
import ProductList from "../components/ProductList";

export default function Shop() {
  return (
    <div className="bg-[#eaeded] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-gray-900">
          Featured Products
        </h1>

        <p className="text-gray-600 mt-2">
          Browse our latest products.
        </p>

        <div className="mt-8">
          <ProductList />
        </div>

      </div>
    </div>
  );
}