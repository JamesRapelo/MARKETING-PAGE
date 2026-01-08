import React from 'react'
import { Link } from 'react-router-dom'
import Carousel from '../components/common/Carousel'

const DashboardPage = () => {
  const [hover, setHover] = React.useState({})

  return (
    <>
      <div className='ad1 bg-linear-to-r from-[#003266] to-[#FAFAFA] to-[#F4B43C] to-[#FBD045] text-white'>
        <div className='flex flex-col justify-center items-center'>
          <p>Congrats to AL Luis on joing the MDRT 2026</p>
          <a href="https://web.facebook.com/share/p/1AT4Hzz5SW/" target="_blank" rel="noopener noreferrer" className='text-[#003266] underline'>
            https://web.facebook.com/share/p/1AT4Hzz5SW/
          </a>
        </div>
      </div>

      <div className='carousel'>
        <Carousel />
      </div>

      <div className='featured'>
        <p className='flex justify-center pt-12 text-3xl text-[#003266]'>Featured</p>

        <div className='pic1 flex justify-center pt-12 gap-8'>
          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Products" className='block' />
            <button
              onClick={() => window.location.href = '/products'}
              onMouseEnter={() => setHover({...hover, products: true})}
              onMouseLeave={() => setHover({...hover, products: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-4 py-2 rounded-full cursor-pointer ${hover.products ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Products
            </button>
          </div>

          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Services" className='block' />
            <button
              onClick={() => window.location.href = '/service'}
              onMouseEnter={() => setHover({...hover, service: true})}
              onMouseLeave={() => setHover({...hover, service: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-4 py-2 rounded-full cursor-pointer ${hover.service ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Services
            </button>
          </div>
        </div>
      </div>

      <div className='ad2'>
        <p className='flex justify-center items-center pt-4'>ADS</p>
      </div>

      {/* ad2 hero: place the provided image and text block below ad2 */}
      <div className='ad2-hero bg-[#003266] text-white p-4 mt-4'>
        <p className='flex justify-center pb-8 text-3xl'>Benefits</p>
        <div className='max-w-275 mx-auto flex items-center gap-20 pb-8'>
          <div className='flex-none w-65 flex justify-center'>
            <img src="/ad2-hero.png" alt="Ad hero" className='w-55 h-55 object-cover rounded-full bg-white' />
          </div>

          <div className='flex-1'>
            <div className='flex flex-col gap-8'>
              <div className='flex items-center gap-4 pb-4 border-b-2 border-yellow-400'>
                <svg className='w-6 h-6 flex shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' /></svg>
                <p className='m-0'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>

              <div className='flex items-center gap-4 pb-4 border-b-2 border-yellow-400'>
                <svg className='w-6 h-6 flex shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' /></svg>
                <p className='m-0'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>

              <div className='flex items-center gap-4 pb-4 border-b-2 border-yellow-400'>
                <svg className='w-6 h-6 flex shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' /></svg>
                <p className='m-0'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>

              <div className='flex items-center gap-4 pb-4 border-b-2 border-yellow-400'>
                <svg className='w-6 h-6 flex shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' /></svg>
                <p className='m-0'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='four-pics max-w-275 mx-auto my-8'>
        <div className='grid grid-cols-2 gap-4'>
          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Explore" className='w-full h-full object-cover block' />
            <button
              onClick={() => window.location.href = '/explore'}
              onMouseEnter={() => setHover({...hover, explore: true})}
              onMouseLeave={() => setHover({...hover, explore: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-6 py-2 rounded-full cursor-pointer transition-all ${hover.explore ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Explore
            </button>
          </div>

          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Sales" className='w-full h-full object-cover block' />
            <button
              onClick={() => window.location.href = '/sales'}
              onMouseEnter={() => setHover({...hover, sales: true})}
              onMouseLeave={() => setHover({...hover, sales: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-6 py-2 rounded-full cursor-pointer transition-all ${hover.sales ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Sales
            </button>
          </div>

          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Shop" className='w-full h-full object-cover block' />
            <button
              onClick={() => window.location.href = '/products'}
              onMouseEnter={() => setHover({...hover, products: true})}
              onMouseLeave={() => setHover({...hover, products: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-6 py-2 rounded-full cursor-pointer transition-all ${hover.products ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Shop
            </button>
          </div>

          <div className='relative overflow-hidden rounded-md'>
            <img src="/apply.jpg" alt="Recruitment" className='w-full h-full object-cover block' />
            <button
              onClick={() => window.location.href = '/recruitment'}
              onMouseEnter={() => setHover({...hover, recruitment: true})}
              onMouseLeave={() => setHover({...hover, recruitment: false})}
              className={`absolute left-1/2 top-[90%] transform -translate-x-1/2 -translate-y-1/2 border-none px-6 py-2 rounded-full cursor-pointer transition-all ${hover.recruitment ? 'bg-[#395998] text-white' : 'bg-white/95 text-[#111]'}`}
            >
              Recruitment
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default DashboardPage