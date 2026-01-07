import React from 'react'
import Header from './header'
import Footer from './footer'

const appLayout = ({ children }) => {
  return (
    <div className='flex h-screen flex-col'>
      <Header />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default appLayout