import React, { useState } from "react";

const Child = ({ data, onAddToCart, onBuyNow }) => {
  return (
    <div className="child-container w-full min-h-screen bg-gray-100 flex flex-wrap justify-center items-start p-6">
      {data.map((item) => (
        <ProductCard 
          key={item.id} 
          item={item} 
          onAddToCart={onAddToCart} 
          onBuyNow={onBuyNow} 
        />
      ))}
    </div>
  );
};

const ProductCard = ({ item, onAddToCart, onBuyNow }) => {
  const [count, setCount] = useState(0);

  const resetCounter = () => setCount(0);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md m-4 p-4 w-72 flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
      <img 
        src={item.profile} 
        alt={item.name} 
        className="w-40 h-40 object-cover rounded-md mb-3"
      />
      <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
      <p className="text-gray-600 text-sm text-center mt-1">{item.describe}</p>
      <h3 className="text-gray-700 mt-2">Color: <span className="font-medium">{item.color}</span></h3>
      <h3 className="text-gray-700">Size: <span className="font-medium">{item.size}</span></h3>
      <h2 className="text-green-600 font-bold text-lg mt-2">{item.price}</h2>

      {/* Quantity Counter */}
      <div className="flex gap-2 items-center mt-4">
        <button
          onClick={decrement}
          className="px-3 py-1 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600"
        >
          -
        </button>
        <span className="text-lg font-semibold">{count}</span>
        <button
          onClick={increment}
          className="px-3 py-1 rounded-lg bg-green-500 text-white font-bold hover:bg-green-600"
        >
          +
        </button>
      </div>

      <button 
        onClick={() => { onAddToCart(item, count); resetCounter(); }}
        className="mt-4 w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Add to Cart
      </button>

      <button 
        onClick={() => onBuyNow(item, count)}
        className="mt-2 w-full py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
      >
        Buy Now
      </button>
    </div>
  );
};

export default Child;
