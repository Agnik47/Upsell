import React from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  return (
    <nav className='w-full h-16 bg-white shadow-md sticky top-0 z-50 flex items-center px-8 justify-between'>
      {/* Logo */}
      <div className='flex items-center'>
        <img
          src={assets.upsell_ai_logo}
          alt="Upsell AI Logo"
          className='h-42 w-auto'
        />
       
      </div>

      {/* Navigation Links */}
      <div className='hidden md:flex items-center gap-8'>
        <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition">Features</a>
        <a href="#pricing" className="text-gray-700 hover:text-blue-600 font-medium transition">Pricing</a>
        <a href="#demo" className="text-gray-700 hover:text-blue-600 font-medium transition">Demo</a>
        <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition">Contact</a>
        <a href="#get-started" className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow transition">Get Started</a>
      </div>
    </nav>
  )
}

export default Navbar
