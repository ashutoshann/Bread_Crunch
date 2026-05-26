'use client'; 

import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Image from 'next/image';
import heroImage from '../public/hero.jpg'; 
import logo from '@/public/logo.png'

const Hero = () => {
 useEffect(()=>{
    AOS.init({
      offset: 200,
      duration: 500,
      easing: 'ease-in-out' // इथे 'ease-in-out' किंवा 'linear' अशी व्हॅल्यू दे
    })
  }, [])
  return (
    <section id='hero' className='w-full flex lg:flex-row flex-col justify-between items-center px-10'>
        {/* Image Section */}
        <div className='lg:w-[50%] w-full flex justify-center'>
            <Image data-aos="zoom-in" src={heroImage} height={800} width={500} alt='hero-banner' className='object-cover'/>
        </div>

        {/* Content Section */}
        <div  data-aos="zoom-in" className='lg:w-[50%] w-full flex flex-col justify-center items-center text-center gap-6 p-10'>
            <Image data-aos="zoom-in" src={logo} width={120} height={100} alt='logo'/>
            <h1 className='text-[50px] text-black leading-[55px] font-bold'>Fresh Bread</h1>
            <p className='max-w-md text-gray-600'>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eveniet voluptas animi dolores autem! Voluptatem, laboriosam.
            </p>
            <button className=' border-2 border-black rounded-full px-14 py-4'>READ MORE</button>
        </div>
    </section>
  )
}

export default Hero;