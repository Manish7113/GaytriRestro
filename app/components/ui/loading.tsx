"use client";

import { useEffect, useState } from "react";

const messages = [
  "Please wait, we are preparing the best for you",
  "Fresh flavors are on the way",
  "Cooking happiness, one dish at a time",
  "Your delicious moment is loading",
];

export default function Loading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-orange-50 z-50">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        {/* Restaurant Name / Logo */}
        <h1 className="text-orange-500 text-xl font-bold tracking-wide">
          Shree Gayatri Restaurant
        </h1>

        {/* Spinner */}
        <div className="h-12 w-12 rounded-full border-4 border-orange-200 border-t-orange-400 animate-spin" />

        {/* Rotating Message */}
        <p className="text-orange-500 text-sm font-medium text-center transition-all duration-500">
          {messages[index]}
        </p>
      </div>
    </div>
  );
}
