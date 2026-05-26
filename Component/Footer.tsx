'use client';
import React from 'react';

const Footer = () => {
  return (
    <footer className='w-full bg-black text-white py-6 px-6 lg:px-20'>
      {/* इथं justify-start च्या ऐवजी justify-center वापरलंय */}
      <div className='max-w-[1400px] mx-auto flex items-center justify-center'>
        
        {/* आता मजकूर सेंटरमध्ये दिसेल */}
        <div className='text-white text-sm font-semibold text-center flex items-center gap-2'>
          <span>©</span>
          <p>Copyright 2026, Crave Bakes, All Rights Reserved</p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;