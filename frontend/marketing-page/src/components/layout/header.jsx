import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-[#003266] text-white py-4">
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link to="/" className="no-underline">
          <div className="flex items-start">
            <img src="/Caelum logo White.png" alt="Caelum logo" className="h-24" />
          </div>
        </Link>

        <div className="flex gap-8">
          <Link to="/recruitment" className={`relative text-white text-lg font-semibold after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${isActive('/recruitment') ? 'after:scale-x-100' : ''}`}>
            RECRUITMENT
          </Link>

          <Link to="/sales" className={` relative text-white text-lg font-semibold after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${isActive('/sales') ? 'after:scale-x-100' : ''} `}>
            SALES
          </Link>
          <div className="relative text-white text-lg font-semibold cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100">
            SERVICES
          </div>
        </div>

        <div className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Search..." 
            className="px-4 py-2 rounded bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
      </div>
    </header>
  )
}

export default Header