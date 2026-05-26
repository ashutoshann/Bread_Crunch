'use client'
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Image from 'next/image' 
import { ourbreads } from '@/export' 

const OurBread = () => {
  useEffect(()=>{
    AOS.init({
      offset: 200,
      duration: 500,
      easing: 'ease-in-sine'
    })
  }, []) 

  return (
    <section 
      className='w-full flex flex-col justify-center gap-10 bg-cover h-fit py-20 bg-center' 
      style={{ backgroundImage: `url('/banner4.jpg')` }}
    >
      <h1 className="text-white text-center text-4xl font-bold">Our Bread</h1>
      
      <div className='w-full grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 justify-center items-center gap-6 p-4'>
         {ourbreads.map((item, index) => (
            <div key={index} className='flex flex-col justify-center items-center gap-4 bg-white py-2 rounded-lg shadow-xl'>
                <h2 className="text-xl font-bold">{item.name}</h2>
                
                {/* Image render करण्यासाठी सुधारित पद्धत */}
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  width={300} 
                  height={300} 
                  className='w-[300px] h-[300px] rounded-lg object-cover cursor-pointer' 
                  priority={true}
                />
                <h1 className='text-[20px] text-black font-semibold'>{item.title}</h1>
                <p>{item.desc}</p>
                <button className=' border-2 border-black-2 rounded-lg px-8 py-2'>ORDER NOW</button>
            </div>
         ))}
      </div>
    </section>
  )
}

export default OurBread