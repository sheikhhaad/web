import React, { useState } from "react"
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import { Link, Navigate, useNavigate } from "react-router-dom"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  let navigate = useNavigate();

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-gray-800" onClick={()=>navigate('/')}>Brand</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="#shop"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Shop
            </a>
            <Link
              to="/cart"
              className="flex items-center text-gray-700 hover:text-indigo-600 font-medium"
            >
              <ShoppingCartIcon className="h-5 w-5 mr-1" />
              Cart
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-800" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden space-y-2 pb-4">
            <a
              href="#shop"
              className="block px-2 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Shop
            </a>
            <Link
              to="/cart"
              className="block px-2 py-2 flex items-center text-gray-700 hover:bg-gray-100 rounded"
            >
              <ShoppingCartIcon className="h-5 w-5 mr-1" />
              Cart
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
