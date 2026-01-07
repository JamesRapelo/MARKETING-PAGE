import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-[#395998] text-white py-4">
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link to="/" className="no-underline">
          <div className="flex items-start">
            <img src="/Caelum logo White.png" alt="Caelum logo" className="h-24" />
          </div>
        </Link>

        <div className="flex gap-8">
          <Link to="/recruitment" className="hover:underline">RECRUITMENT</Link>
          <Link to="/sales" className="hover:underline">SALES</Link>
          <div>SERVICES</div>
        </div>

        <div>
          <div>Search</div>
        </div>
      </div>
    </header>
  )
}

export default Header
