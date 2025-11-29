import React from 'react'
import Hero from '../components/Hero'
import Trial from '../components/Trial'
import Showcase from '../components/Showcase'
import Need from '../components/Need'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Hero />
        <Trial/>
        <Showcase/>
        <Need/>
        {/* <Pricing/> */}
        <FAQ/>
        <Footer/>
    </div>
  )
}

export default Home