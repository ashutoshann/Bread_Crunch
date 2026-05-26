'use client';

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaQuoteLeft } from 'react-icons/fa';
// खालील ओळ ऍड कर (तुझ्या फाईलच्या नावाप्रमाणे पाथ तपासा)
import { clients } from '@/export'; 

const Clients = () => {
   useEffect(()=>{
     AOS.init({
       offset: 200,
       duration: 500,
       easing: 'ease-in-out'
     })
   }, [])
 
   return (
    <section className='w-full flex flex-col justify-center items-center gap-20 h-fit bg-cover lg:px-20 bg-center lg:py-10' style={{backgroundImage:`url('/banner1.jpg')`}}>
        <h1 className='text-[55px] text-white font-semibold'> Read Our Clients What Says </h1>
        <div className='w-full grid lg:grid-cols-4 grid-cols-1 justify-center items-center lg:gap-8 gap-20'>
          {
            clients.map((item: any, index: number) => (
              <div key={index} className='p-6 bg-orange-500 rounded-xl shadow-lg  relative lg:h-[350px]' >
                 {/* इथे तुझा डेटा डिस्प्ले कर */}
               <div className='bg-white p-6 rounded-full text-orange-500 absolute -top-10'>
                           <FaQuoteLeft className='size-10'/>
               </div>
               <p className='text-white mt-10'>{item.about}</p>
               <h1 className='text-white font-bold'>{item.name}</h1>
              </div>
            ))
          }
        </div>
    </section>
   )
}

export default Clients;