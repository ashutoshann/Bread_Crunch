'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';
import Image from 'next/image';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 'h-16' (64px) हे मोबाईलसाठी परफेक्ट आहे
    <header className='w-full h-25 bg-black px-4 flex items-center justify-between sticky top-0 z-50'>
      
      {/* लोगो - बॅकग्राउंडसह */}
      <div className='bg-white p-1 rounded-sm'>
        <Image src='/logo.png' alt='Logo' width={90} height={25} />
      </div>

      {/* डेस्कटॉप नेव्हिगेशन (मोबाईलवर hidden) */}
      <nav className='hidden md:flex gap-6 text-white font-semibold text-xs lg:text-sm'>
        <Link href='#about'>ABOUT</Link>
        <Link href='#breads'>BREADS</Link>
        <Link href='#menu'>MENU</Link>
        <Link href='#testimonials'>TESTIMONIALS</Link>
        <Link href='#contact'>CONTACT</Link>
      </nav>

      {/* डेस्कटॉप बटण (मोबाईलवर hidden) */}
      <button className='hidden md:block bg-orange-600 text-white px-4 py-1.5 rounded-full text-sm font-bold hover:bg-orange-700'>
        ORDER NOW
      </button>

      {/* हॅम्बर्गर मेनू बटण (मोबाईलसाठी) */}
      <div className='md:hidden text-white text-2xl cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* मोबाईल ड्रॉपडाउन मेनू */}
      {isOpen && (
        <div className='absolute top-16 left-0 w-full bg-black flex flex-col items-center gap-4 py-8 text-white md:hidden shadow-lg border-t border-gray-800'>
          <Link href='#about' onClick={() => setIsOpen(false)}>ABOUT</Link>
          <Link href='#breads' onClick={() => setIsOpen(false)}>BREADS</Link>
          <Link href='#menu' onClick={() => setIsOpen(false)}>MENU</Link>
          <Link href='#testimonials' onClick={() => setIsOpen(false)}>TESTIMONIALS</Link>
          <Link href='#contact' onClick={() => setIsOpen(false)}>CONTACT</Link>
          <button className='bg-orange-600 px-6 py-2 rounded-full font-bold mt-2'>ORDER NOW</button>
        </div>
      )}
    </header>
  );
};
export default Header;