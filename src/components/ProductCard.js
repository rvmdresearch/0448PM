import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="relative bg-white p-6 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-xl card">
      {product.onSale && (
        <div className="absolute top-3 left-3 bg-gold text-white px-3 py-1 rounded-full text-xs font-semibold sale-badge">
          SALE
        </div>
      )}
      <div className="flex justify-center mb-4">
        {product.imageMain ? (
          <img src={product.imageMain} alt={product.name} className="w-32 h-auto object-contain" />
        ) : (
          <div className="relative w-24 h-40">
            <img
              src={product.imageBase}
              alt={product.name}
              className="w-full h-full object-contain"
            />
            <img
              src={product.goldCap}
              alt="gold cap"
              className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24"
            />
            <img
              src={product.logoSmall}
              alt="logo"
              className="absolute top-16 left-1/2 transform -translate-x-1/2 w-14"
            />
          </div>
        )}
      </div>
      <h3 className="text-xl font-semibold text-navy text-center font-body">{product.name}</h3>
      <p className="text-center text-sm text-gray-600 font-body">{product.dose}</p>
      <div className="text-center font-bold text-navy my-1 font-body">
        {product.originalPrice && (
          <span className="line-through text-gray-400 mr-1">{product.originalPrice}</span>
        )}
        <span>{product.price}</span>
      </div>
      <p className="text-center text-xs text-gray-500 mb-2 font-body">Earn {product.points} Points</p>
      <button className="w-full bg-gold text-navy py-3 rounded-lg font-semibold tracking-wide shadow-sm hover:shadow-md transition font-body">
        Select Options
      </button>
      <div className="flex justify-center mt-3">
        <div className="text-xs px-2 py-1 bg-green-50 border border-green-400 rounded-full flex items-center gap-1 font-body">
          <span>✓</span> Third-party Lab Tested
        </div>
      </div>
    </div>
  );
}
