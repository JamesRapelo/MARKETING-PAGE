import React, { useState, useEffect } from 'react'

const images = [
  'https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1200&q=60',
  '/apply.jpg',
  '/caelummodified.png'
]

const Carousel = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-[85vh] max-w-none m-0 overflow-hidden">
      <img
        key={index}
        src={images[index]}
        alt={`slide-${index}`}
        className="w-full h-full object-cover block transition-opacity duration-1000 ease-in-out"
      />

      <button
        onClick={() => setIndex((index - 1 + images.length) % images.length)}
        className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
        aria-label="Previous slide"
      >
        ‹
      </button>

      <button
        onClick={() => setIndex((index + 1) % images.length)}
        className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-5 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={i === index ? 'w-3 h-3 rounded-full bg-white' : 'w-2.5 h-2.5 rounded-full bg-white/60'}
          />
        ))}
      </div>
    </div>
  )
}

export default Carousel
