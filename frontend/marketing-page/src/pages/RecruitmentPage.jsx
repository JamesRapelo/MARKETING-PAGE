import React, { useState } from 'react'

const RecruitmentPage = () => {
  const [active, setActive] = useState(null)

  const faqs = [
    { q: 'Lorem ipsum dolor sit amet?', a: 'Lorem ipsum dolor sit amet. Et eaque aperiam ut nobis quo aut maiores eveniet qui soluta maiores cum rerum est. Rerum saepe hic atque molestias cum.' },
    { q: 'Lorem ipsum dolor sit amet? Qui ratione provident ea veritatis?', a: 'Lorem ipsum dolor sit amet. Et eaque aperiam ut nobis quo aut maiores eveniet qui soluta maiores cum rerum est.' },
    { q: 'Lorem ipsum dolor sit amet?', a: 'Short answer example for this question to show expanded content.' },
    { q: 'Lorem ipsum dolor sit amet Qui ratione provident ea veritatis?', a: 'Another explanation example that appears when expanded.' },
    { q: 'Lorem ipsum dolor sit amet?', a: 'Right-column answer placeholder 1.' },
    { q: 'Lorem ipsum dolor sit amet?', a: 'Right-column answer placeholder 2.' },
    { q: 'Lorem ipsum dolor sit amet?', a: 'Right-column answer placeholder 3.' },
    { q: 'Lorem ipsum dolor sit amet?', a: 'Right-column answer placeholder 4.' }
  ]

  return (
    <>
    <div className='relative h-[70vh] w-full'>
      <div className='absolute inset-0 bg-cover' style={{backgroundImage: "url('/apply.jpg')"}} />
      <div className='relative flex justify-center h-full'>
        <p className='text-3xl text-[#003266] mt-5'>RECRUIT EXPERTS THAT CARES</p>
      </div>
    </div>

    <div className='MP flex flex-col items-center pt-10 pb-12'>
      <div className='mppic w-full max-w-275 h-full flex items-center gap-100 p-6 md:p-8'>
        <div className='shrink-0 flex flex-col items-center'>
          <img src="/ad2-hero.png" alt="Rafael B. Arceo" className='w-24 h-24 md:w-28 md:h-28 object-cover rounded-full border-4 border-white shadow-sm' />
          <div className='mt-3 text-center'>
            <div className='font-semibold text-sm text-[#2b4b73]'>Rafael B. Arceo</div>
            <div className='text-xs text-gray-500'>Managing Partner</div>
          </div>
        </div>

        <blockquote className='sentence text-gray-700 text-sm md:text-base italic leading-relaxed'>
          "Lorem ipsum dolor sit amet. Qui nisi debitis in quia minus qui odio temporibus sit consequatur odio cum provident ipsa ex porro sint rem tempore magnam. Et molestiae aliquid vel cumque dolore 33 ipsum repellendus et eveniet accusantium. At necessitatibus sunt non sunt neque ad assumenda tenetur."
        </blockquote>
      </div>
    </div>

    <div className='core_values w-full bg-linear-to-r from-[#294b80] via-[#325b97] to-[#2f5aa2] text-white py-12'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-8 text-[#f4b43c]'>Core Values</h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Accountability</h3>
            <p className='text-sm text-white/80'>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>

          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Shared Responsibility</h3>
            <p className='text-sm text-white/80'>Learn and grow together; we take ownership of outcomes and support one another to deliver results.</p>
          </div>

          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Radical Transparency</h3>
            <p className='text-sm text-white/80'>Open, honest communication that builds trust and helps us move faster as a team.</p>
          </div>

          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Open Communication</h3>
            <p className='text-sm text-white/80'>We encourage feedback and discussion to ensure alignment and continuous improvement.</p>
          </div>

          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Competency</h3>
            <p className='text-sm text-white/80'>We hire and develop talented people who deliver high-quality work and take pride in craft.</p>
          </div>

          <div className='p-5 bg-white/5 rounded-md'>
            <h3 className='font-semibold text-lg text-[#f4b43c] mb-2'>Constant Improvement</h3>
            <p className='text-sm text-white/80'>We iterate quickly, learn from outcomes, and continuously raise the bar on what we deliver.</p>
          </div>
        </div>
      </div>
    </div>

    <div className='faq w-full py-12'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-2xl md:text-3xl font-bold text-center mb-8 text-[#003266]'>Frequently Asked Questions</h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* Left column (first 4) */}
          <div className='space-y-4'>
            {(() => {
              const left = faqs.slice(0, 4)
              return left.map((item, i) => {
                const idx = i
                const isActive = active === idx
                return (
                  <button
                    key={idx}
                    onClick={() => setActive(isActive ? -1 : idx)}
                    className={`w-full text-left p-4 rounded-md flex items-start gap-4 border ${isActive ? 'border-[#003266] bg-white/5' : 'border-gray-300 bg-white/0'}`}>
                    <div className='flex-1'>
                      <div className='flex items-center justify-between'>
                        <div className='font-medium text-sm text-[#003266]'>{item.q}</div>
                      </div>
                      {isActive && <p className='mt-3 text-sm text-[#003266]'>{item.a}</p>}
                    </div>
                    <div className='w-7 h-7 flex items-center justify-center rounded-full border text-sm'>{isActive ? '−' : '+'}</div>
                  </button>
                )
              })
            })()}
          </div>

          {/* Right column (next 4) */}
          <div className='space-y-4'>
            {(() => {
              const right = faqs.slice(4)
              return right.map((item, j) => {
                const idx = j + 4
                const isActive = active === idx
                return (
                  <button
                    key={idx}
                    onClick={() => setActive(isActive ? -1 : idx)}
                    className={`w-full text-left p-4 rounded-md flex items-center justify-between gap-4 border ${isActive ? 'border-[#003266] bg-white/5' : 'border-gray-300 bg-white/0'}`}>
                    <div className='flex-1'>
                      <div className='flex items-center justify-between'>
                        <div className='font-medium text-sm text-[#003266]'>{item.q}</div>
                      </div>
                      {isActive && <p className='mt-3 text-sm text-[#003266]'>{item.a}</p>}
                    </div>
                    <div className='w-7 h-7 flex items-center justify-center rounded-full border text-sm'>{isActive ? '−' : '+'}</div>
                  </button>
                )
              })
            })()}
          </div>
        </div>
      </div>
    </div>

    <div className='join w-full py-12 bg-white'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='text-center mb-6'>
          <div className='text-2xl uppercase tracking-wider text-[#003266]'>Come join us as</div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
          <div className='relative flex flex-col items-center justify-between overflow-hidden rounded-md'>
            <div className='w-full h-72 bg-[#355b97] flex items-center justify-center'>
              <img src='/join-agent.png' alt='Agents' className='h-64 object-contain' />
            </div>
            <div className='-mt-14 text-center px-4'>
              <h3 className='text-white font-bold text-xl uppercase bg-[#355b97] inline-block px-6 py-2 rounded-md'>Agents</h3>
            </div>
            <div className='mt-6 mb-4'>
              <button className='bg-[#f0b429] text-white px-6 py-2 rounded-md font-semibold'>Apply Now</button>
            </div>
          </div>

          <div className='relative flex flex-col items-center justify-between overflow-hidden rounded-md'>
            <div className='w-full h-72 bg-[#f0b429] flex items-center justify-center'>
              <img src='/join-advisor.png' alt='Financial Advisor' className='h-64 object-contain' />
            </div>
            <div className='-mt-14 text-center px-4'>
              <h3 className='text-white font-bold text-xl uppercase inline-block px-6 py-2 rounded-md'>Financial Advisor</h3>
            </div>
            <div className='mt-6 mb-4'>
              <button className='bg-[#2b4b73] text-white px-6 py-2 rounded-md font-semibold'>Apply Now</button>
            </div>
          </div>

          <div className='relative flex flex-col items-center justify-between overflow-hidden rounded-md'>
            <div className='w-full h-72 bg-[#355b97] flex items-center justify-center'>
              <img src='/join-consultant.png' alt='Financial Consultant' className='h-64 object-contain' />
            </div>
            <div className='-mt-14 text-center px-4'>
              <h3 className='text-white font-bold text-xl uppercase bg-[#355b97] inline-block px-6 py-2 rounded-md'>Financial Consultant</h3>
            </div>
            <div className='mt-6 mb-4'>
              <button className='bg-[#f0b429] text-white px-6 py-2 rounded-md font-semibold'>Apply Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default RecruitmentPage