import Banner from '@/Component/Banner'
import Clients from '@/Component/Clients'
import Contact from '@/Component/Contact'
import Footer from '@/Component/Footer'
import Header from '@/Component/Header'
import Hero from '@/Component/Hero'
import OurBread from '@/Component/OurBread'
import OurMenu from '@/Component/OurMenu'
import Whyus from '@/Component/Whyus'

import React from 'react'

const page = () => {
  return (
    <>
    <Header/>
    <Hero/>
    <OurBread/>
    <Whyus/>
    <OurMenu/>
    <Banner/>
    <Clients/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default page