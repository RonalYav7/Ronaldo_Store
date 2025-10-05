import React, { useState } from "react";
import Child from "./Child";

const Parents = () => {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const handleAddToCart = (item) => {
    setCart([...cart, item]);
  };

  // Remove item from cart
  const handleRemoveFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const products = [
    {
      id: 1,
      profile: "https://i.pinimg.com/1200x/80/38/34/803834f5d7756a849c471184f81bbf02.jpg",
      name: "Orange T-Shirt",
      price: "$50",
      color: "Orange",
      size: "M",
      describe: "Comfortable cotton t-shirt",
    },
    {
      id: 2,
      profile: "https://i.pinimg.com/736x/e1/5b/ac/e15bace5fae48a5157a822af8e013e89.jpg",
      name: "Classic Blue Jeans",
      price: "$75",
      color: "Blue",
      size: "32/32",
      describe: "Straight fit denim jeans, durable and stylish",
    },
    {
      id: 3,
      profile: "https://i.pinimg.com/1200x/e4/fe/55/e4fe5576fbd14eb44eb48359d7e57230.jpg",
      name: "Black Pullover Hoodie",
      price: "$60",
      color: "Black",
      size: "L",
      describe: "Warm fleece lining, perfect for chilly evenings",
    },
    {
      id: 4,
      profile: "https://i.pinimg.com/736x/11/e8/87/11e88743cbc18dafae1296ef34d9e075.jpg",
      name: "White Leather Sneakers",
      price: "$95",
      color: "White",
      size: "10 US",
      describe: "Casual, low-top sneakers with genuine leather",
    },
    {
      id: 5,
      profile: "https://i.pinimg.com/736x/b2/34/4a/b2344a36fde7224df886c12196e8cb3c.jpg",
      name: "Crimson Maxi Dress",
      price: "$120",
      color: "Red",
      size: "S",
      describe: "Elegant floor-length dress with a subtle V-neck",
    },
    {
      id: 6,
      profile: "https://i.pinimg.com/736x/c0/79/2d/c0792db47eb9d4fa6c9aa52e3fe154fa.jpg",
      name: "Oversized Gray Sweater",
      price: "$55",
      color: "Gray",
      size: "XL",
      describe: "Soft knit material, great for layering",
    },
    {
      id: 7,
      profile: "https://i.pinimg.com/736x/df/15/c3/df15c36b542300fc817c2e6f49ff96a6.jpg",
      name: "Military Green Jacket",
      price: "$110",
      color: "Green",
      size: "M",
      describe: "Lightweight bomber style jacket with utility pockets",
    },
    {
      id: 8,
      profile: "https://i.pinimg.com/736x/46/ca/08/46ca086179183f5f7baeeca305b4276b.jpg",
      name: "Pleated Yellow Skirt",
      price: "$45",
      color: "Yellow",
      size: "28",
      describe: "Knee-length skirt with fine pleating",
    },
    {
      id: 9,
      profile: "https://i.pinimg.com/736x/68/37/16/6837160135fbae14481d2c8e6e1a6ca7.jpg",
      name: "Striped Oxford Shirt",
      price: "$65",
      color: "Blue/White",
      size: "15.5",
      describe: "Formal button-down shirt with fine vertical stripes",
    },
    {
      id: 10,
      profile: "https://i.pinimg.com/1200x/cf/13/f6/cf13f6e2a1ede7fc73f8741128de0a36.jpg",
      name: "High-Waist Denim Shorts",
      price: "$40",
      color: "Light Blue",
      size: "27",
      describe: "Distressed look, perfect for summer",
    },
    {
      id: 11,
      profile: "https://i.pinimg.com/1200x/65/7b/5a/657b5ad4890364e093ecfb59cad9653f.jpg",
      name: "Brown Leather Boots",
      price: "$150",
      color: "Brown",
      size: "9 US",
      describe: "Ankle-high boots with side zipper",
    },
    {
      id: 12,
      profile: "https://i.pinimg.com/736x/17/11/7f/17117f94be1a991cafee30420c6859eb.jpg",
      name: "Silk Pink Blouse",
      price: "$70",
      color: "Pink",
      size: "S",
      describe: "Lightweight silk-blend material, very flowy",
    },
    {
      id: 13,
      profile: "https://i.pinimg.com/1200x/2b/c3/f9/2bc3f9cab2a7be87626a1b97a2b1073b.jpg",
      name: "Geometric Swim Trunks",
      price: "$35",
      color: "Navy/Teal",
      size: "M",
      describe: "Quick-dry fabric with a fun geometric pattern",
    },
    {
      id: 14,
      profile: "https://i.pinimg.com/1200x/e1/ed/25/e1ed25abbd3fd7a94f0d6e9e5370bdc3.jpg",
      name: "Cashmere Cardigan",
      price: "$180",
      color: "Beige",
      size: "L",
      describe: "Luxuriously soft cashmere knit, button closure",
    },
    {
      id: 15,
      profile: "https://i.pinimg.com/1200x/a2/f5/96/a2f5964427f93557790422bc842bbac2.jpg",
      name: "Athletic Black Leggings",
      price: "$48",
      color: "Black",
      size: "XS",
      describe: "High-stretch material, ideal for yoga and running",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <h1 className="text-3xl font-bold text-center">Clothes Shopping</h1>
      </header>

      {/* Product Section */}
      <Child data={products} onAddToCart={handleAddToCart} />

      {/* Cart Section */}
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-white shadow-md rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">
          🛒 Cart ({cart.length} items)
        </h2>
        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {cart.map((item, index) => (
              <li
                key={index}
                className="py-3 flex justify-between items-center"
              >
                <div>
                  <span className="font-medium">{item.name}</span>{" "}
                  <span className="text-sm text-gray-500">({item.size})</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-green-600 font-semibold">
                    {item.price}
                  </span>
                  <button
                    onClick={() => handleRemoveFromCart(index)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Parents;
