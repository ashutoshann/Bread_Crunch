import { menus } from '@/export'
import React from 'react'

const OurMenu = () => {
  return (
    <>
      <section 
        className='w-full bg-cover bg-center flex flex-col h-fit justify-start items-center gap-10 lg:px-10 py-20 px-10' 
        style={{ backgroundImage: `url('/banner10.jpg')` }}
      >
        <h1 className='text-white font-semibold text-[55px]'>Our Fresh Menu</h1>
        
        <div className='grid lg:grid-cols-3 grid-cols-1 justify-center items-center gap-6'>
          {
            menus.map((item: any, index: number) => (
              <div 
                className='flex flex-col justify-start gap-4 bg-black p-10 rounded-xl h-60 opacity-80' 
                key={index}
              >
                {/* डेटा डिस्प्ले करण्यासाठी खालील ओळी ऍड केल्या आहेत */}
                <h2 className='text-white text-2xl font-bold'>{item.title}</h2>
                <p className='text-gray-300'>{item.about}</p>
                <span className='text-yellow-500 font-bold text-xl'>{item.price}</span>
              </div>
            ))
          }
        </div>
      </section>
    </>
  )
}

export default OurMenu