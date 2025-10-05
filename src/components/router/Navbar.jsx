// src/components/router/Navbar.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-full shadow-md">
      <div className="bg-blue-600 text-white p-4 text-center font-bold text-lg">
        MyWebsite
      </div>
      <div className='space-x-4 p-4 bg-gray-100 flex justify-center'>
        <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'text-blue-600 font-semibold'
                : 'text-gray-600 hover:text-blue-600'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? 'text-blue-600 font-semibold'
                : 'text-gray-600 hover:text-blue-600'
            }
          >
            About
          </NavLink>
      </div>
      
    </nav>
  )
}

export default Navbar