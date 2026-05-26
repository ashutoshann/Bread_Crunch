import React from 'react'

const Contact = () => {
  return (
    <section className='w-full py-16 px-6 lg:px-20 bg-cover bg-center' style={{ backgroundImage: `url('/banner.jpg')` }}>
      
      {/* 1. वरचा भाग: हेडिंग आणि फॉर्म */}
      <div className='w-full max-w-4xl mx-auto flex flex-col items-end'>
        <div className='w-full lg:w-1/2'>
          <h1 className='text-4xl lg:text-[55px] font-semibold mb-4'>Contact Us</h1>
          <p className='text-gray-700 mb-8'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Expedita, aliquam.</p>

          <div className='flex flex-col gap-4'>
            {/* फॉर्म इनपुट्स */}
            <div className='flex gap-4'>
              <div className='w-1/2'>
                <p className='font-bold mb-1'>Full Name</p>
                <input type="text" placeholder='Enter your full name' className='w-full p-3 rounded-md border border-gray-400' />
              </div>
              <div className='w-1/2'>
                <p className='font-bold mb-1'>Email</p>
                <input type="text" placeholder='Enter your valid email' className='w-full p-3 rounded-md border border-gray-400' />
              </div>
            </div>
            
            <button className='w-full bg-black text-white py-3 rounded-md font-bold mt-2'>
              SUBMIT
            </button>
          </div>
        </div>
      </div>

      {/* 2. खालचा भाग: ३ कॉलम्स (Find Us / Call Us) */}
      <div className='w-full max-w-4xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-8'>
        <div>
          <h2 className='font-bold text-xl mb-2'>FIND US</h2>
          <p>121 Rock Street, 21<br/>Avenue, New York, NY<br/>92103-9000</p>
        </div>
        <div>
          <h2 className='font-bold text-xl mb-2'>FIND US</h2>
          <p>121 Rock Street, 21<br/>Avenue, New York, NY<br/>92103-9000</p>
        </div>
        <div>
          <h2 className='font-bold text-xl mb-2'>CALL US</h2>
          <p>121 Rock Street, 21<br/>Avenue, New York, NY<br/>92103-9000</p>
        </div>
      </div>

    </section>
  )
}

export default Contact