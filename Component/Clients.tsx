'use client';

import React, { useEffect } from 'react';
// @ts-ignore
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaQuoteLeft } from 'react-icons/fa';
import { clients } from '@/export'; 

const Clients = () => {
   useEffect(() => {
     // @ts-ignore
     AOS.init({
       offset: 200,
       duration: 500,
       easing: 'ease-in-out'
     });
   }, []);
 
   return (
    <section className='w-full flex flex-col justify-center items-center gap-20 h-fit bg-cover lg:px-20 bg-center lg:py-20 py-10' style={{backgroundImage:`url('/banner1.jpg')`}}>
        
        <h1 className='text-[35px] lg:text-[55px] text-white font-semibold text-center'> 
            Read What Our Clients Say 
        </h1>

        <div className='w-full grid lg:grid-cols-4 grid-cols-1 justify-center items-center lg:gap-8 gap-16 px-10'>
          {
            clients.map((item: any, index: number) => (
              <div 
                key={index} 
                className='p-6 bg-orange-500 rounded-xl shadow-lg relative lg:h-[300px] flex flex-col justify-center items-center text-center mt-10'
                data-aos="zoom-in"
              >
                 <div className='bg-white p-4 rounded-full text-orange-500 absolute -top-10 shadow-md'>
                    <FaQuoteLeft className='size-8'/>
                 </div>
                 
                 <p className='text-white mt-8 text-sm italic'>{item.about}</p>
                 <h1 className='text-white font-bold mt-4 text-lg'>{item.name}</h1>
              </div>
            ))
          }
        </div>
    </section>
   )
}

export default Clients;