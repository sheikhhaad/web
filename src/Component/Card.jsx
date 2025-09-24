import React, { useState } from "react"
import { ShoppingCartIcon, HeartIcon } from "@heroicons/react/24/outline"
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid"

const Card = ({ title, img, price, id }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
  setIsAdded(true)

  // Get old cart
  const existingCart = JSON.parse(localStorage.getItem("cart")) || []

  // Check if product exists
  const exists = existingCart.find((item) => item.id === id)

  if (exists) {
    // Increase quantity
    const updatedCart = existingCart.map((item) =>
      item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
    )
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  } else {
    // Add new product with quantity 1
    const newItem = { title, img, price, id, quantity: 1 }
    const updatedCart = [...existingCart, newItem]
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  // Reset button after 2 sec
  setTimeout(() => setIsAdded(false), 2000)
}

  return (
    <div className="max-w-sm bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Section */}
      <div className="relative">
        <img
          src={img}
          alt={title}
          className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
        />

        {/* Wishlist Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
        >
          {isLiked ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 h-14">
          {title}
        </h3>

        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-gray-900">${price}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className={`w-full flex items-center justify-center py-2 px-4 rounded-md font-medium transition-all duration-300 ${
            isAdded
              ? "bg-green-500 text-white"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isAdded ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 
                     5.291A7.962 7.962 0 014 12H0c0 
                     3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCartIcon className="h-4 w-4 mr-2" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default Card
