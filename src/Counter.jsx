import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-6 text-4xl font-bold text-gray-800">
          Counter Application
        </h1>

        <h2 className="mb-8 text-3xl font-semibold text-blue-600">
          Count: {count}
        </h2>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={increment}
            className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            Increment
          </button>

          <button
            onClick={decrement}
            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Decrement
          </button>

          <button
            onClick={reset}
            className="rounded-lg bg-gray-700 px-5 py-3 font-semibold text-white hover:bg-gray-800"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;