'use client'; 

import { useEffect } from 'react';
import 'aos/dist/aos.css';
import Image from 'next/image';
import heroImage from '../public/hero.jpg'; 
import logo from '@/public/logo.png';

const Hero = () => {
  useEffect(() => {
    // Dynamic import inside useEffect
    import('aos').then((AOS) => {
      AOS.init({
        offset: 200,
        duration: 500,
        easing: 'ease-in-out'
      });
    });
  }, []);

  return (
    <section id='hero' className='w-full flex lg:flex-row flex-col justify-between items-center px-10'>
        <div className='lg:w-[50%] w-full flex justify-center'>
            {/* data-aos इथं तसाच ठेव */}
            <div data-aos="zoom-in">
              <Image src={heroImage} height={800} width={500} alt='hero-banner' className='object-cover'/>
            </div>
        </div>

        <div data-aos="zoom-in" className='lg:w-[50%] w-full flex flex-col justify-center items-center text-center gap-6 p-10'>
            <Image src={logo} width={120} height={100} alt='logo'/>
            <h1 className='text-[50px] text-black leading-[55px] font-bold'>Fresh Bread</h1>
            <button className='border-2 border-black rounded-full px-14 py-4'>READ MORE</button>
        </div>
    </section>
  );
};

export default Hero;