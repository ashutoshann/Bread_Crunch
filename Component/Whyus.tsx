import React from 'react'
import Image from 'next/image' 
import banner6 from '@/public/banner6.jpg' 

const Whyus = () => {
  return (
    <section className='w-full py-20 px-6 bg-gray-50 flex justify-center'>
        {/* मुख्य कंटेनर जो डेस्कटॉपवर आडवा (Row) आणि मोबाईलवर उभा (Col) असेल */}
        <div className='max-w-6xl w-full flex flex-col md:flex-row justify-between items-center gap-12'> 
          
          {/* डावी बाजू: मजकूर (Text Side) */}
          <div className='flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6'>
            <h1 className='text-[40px] md:text-[50px] text-black font-bold leading-tight'>
              Where Every Treat <br /> Tells a Story
            </h1>
            <p className='text-gray-600 leading-relaxed max-w-lg'>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
              Necessitatibus minima nemo, sit saepe, fugit tempore harum 
              enim consectetur numquam asperiores ratione voluptatibus 
              excepturi obcaecati. Labore doloribus eveniet enim optio veritatis!
            </p>
            <button className='border-2 border-black rounded-full px-14 py-4 font-semibold hover:bg-black hover:text-white transition-colors duration-300'>
              READ MORE
            </button>
          </div>
          
          {/* उजवी बाजू: इमेज (Image Side) */}
          <div className="flex-1 w-full h-[300px] md:h-[500px] relative shadow-lg rounded-2xl overflow-hidden">
            <Image 
              src={banner6} 
              alt="Why us banner" 
              fill 
              className='object-cover' 
            />
          </div>
        </div>
    </section>
  )
}

export default Whyus