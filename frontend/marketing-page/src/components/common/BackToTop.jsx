import React, { useState, useEffect } from 'react'

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-linear-to-r from-[#003266] to-[#FAFAFA] to-[#F4B43C] to-[#FBD045] text-white border-none px-3 py-3 rounded-full w-12 h-12 flex items-center justify-center text-xl z-1000 transition-opacity cursor-pointer"
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </>
  )
}

export default BackToTop
