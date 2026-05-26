'use client'
import Image from 'next/image'
import React from 'react'

const Banner = () => {
  return (
    <>
    <section className='flex flex-col justify-center items-center gap-6 px-10 py-10 lg:px-20'>
      <h1 className='text-[50px] text-black leading-[60px] text-center'>
        Our Fresh daily Bread is the <br /> hero our breakfast menu
      </h1>
      <p className='text-center text-xl text-slate-600'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti dicta omnis, reiciendis soluta quibusdam saepe itaque amet autem magni, quam magnam labore numquam laudantium quasi nobis expedita assumenda adipisci ratione.
      </p>
      <button className='border-2 border-black rounded-full px-14 py-4'>
        READ MORE
      </button>
      
      {/* इथे बदल केला आहे */}
      <Image src='/banner3.jpg' alt='Banner Image' width={800} height={300} />

    </section>
    </>
  )
}

export default Banner