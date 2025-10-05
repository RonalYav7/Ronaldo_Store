import React, { useEffect } from 'react';
import { useState as usestate } from 'react';

const UseEffect = () => {
  const [seconds, setSeconds] = usestate(0);   
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((count) => count + 1);
    }, 1000); 
    return () => clearInterval(interval);
  }, []);
  return (
  <div className="flex flex-col justify-center items-center gap-6 ">
    <h1 className="text-3xl font-bold text-gray-800">
      Time Elapsed: <span className="text-blue-600">{seconds}</span> seconds
    </h1>

    <button
      onClick={() => setSeconds(0)}
      className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md 
                 hover:bg-blue-600 hover:shadow-lg active:scale-95 transition-all"
    >
      Reset
    </button>
  </div>
);

};

export default UseEffect;
