// HomePage.jsx
"use client";
import React from "react";
import { ShoppingCart, Bell, User } from "lucide-react";


const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex items-center justify-between py-4 px-6 gap-4">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-gray-900">CR7 Store</h1>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Notification */}
            <button className="relative p-2 text-gray-600 hover:text-blue-600">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                3
              </span>
            </button>

            {/* Login/Register */}
            <button className="px-4 py-2 text-sm font-medium text-gray-700 border rounded-lg hover:bg-gray-100">
              Login
            </button>
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Register
            </button>

            {/* Cart */}
            <button className="flex items-center bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200">
              <ShoppingCart size={20} className="mr-2" />
              <span>Cart (0)</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Shop Ronaldo’s Official Collection
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto">
            Discover the latest CR7 products including perfume, jerseys,
            sneakers, and more. Designed for fans. Made for champions.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* Filter + Categories */}
      <section className="container mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800">Explore Categories</h3>

          {/* Filter Dropdown */}
          <select className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Products</option>
            <option value="perfume">Perfume</option>
            <option value="jersey">Jersey</option>
            <option value="underwear">Underwear</option>
            <option value="sneakers">Sneakers</option>
          </select>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Perfume", img: "https://via.placeholder.com/300x200" },
            { name: "Jersey", img: "https://via.placeholder.com/300x200" },
            { name: "Underwear", img: "https://via.placeholder.com/300x200" },
            { name: "Sneakers", img: "https://via.placeholder.com/300x200" },
          ].map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="text-lg font-semibold text-gray-800">
                  {cat.name}
                </h4>
                <div className="flex justify-center gap-3 mt-4">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Shop Now
                  </button>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 mt-auto">
        <div className="container mx-auto px-6 text-center">
          <h5 className="text-lg font-semibold mb-3">CR7 Store</h5>
          <p className="text-sm mb-4">
            Official Ronaldo Products. Worldwide Shipping.
          </p>
          <p className="text-xs">
            &copy; {new Date().getFullYear()} CR7 Store. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
