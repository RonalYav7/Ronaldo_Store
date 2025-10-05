// State.jsx - Remove the outer centering div
import React, { useState } from "react";

const State = () => {
  const [count, setCount] = useState(0);

  const resetCounter = () => setCount(0);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md transform hover:scale-105 transition-transform duration-300">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-2xl text-white font-bold">#</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">State Counter</h1>
        <p className="text-gray-500">Interactive React State Demo</p>
      </div>

      {/* Counter Display */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-8 border-2 border-blue-100">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Current Count</p>
        <div className="text-6xl font-bold text-gray-800 bg-white rounded-xl py-4 shadow-inner">
          {count}
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <button
            onClick={decrement}
            className="flex-1 py-4 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 
                       active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <span className="text-xl">-</span>
            Decrement
          </button>
          
          <button
            onClick={increment}
            className="flex-1 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 
                       active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <span className="text-xl">+</span>
            Increment
          </button>
        </div>
        
        <button
          onClick={resetCounter}
          className="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 
                     active:scale-95 transition-all duration-200 border border-gray-300 hover:border-gray-400"
        >
          Reset Counter
        </button>
      </div>

      {/* Status Indicator */}
      <div className="mt-6 text-center">
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          count > 0 ? 'bg-green-100 text-green-800' : 
          count < 0 ? 'bg-red-100 text-red-800' : 
          'bg-blue-100 text-blue-800'
        }`}>
          <span className={`w-2 h-2 rounded-full mr-2 ${
            count > 0 ? 'bg-green-500' : 
            count < 0 ? 'bg-red-500' : 
            'bg-blue-500'
          }`}></span>
          {count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Neutral'}
        </div>
      </div>
    </div>
  );
};

export default State;