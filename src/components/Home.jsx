import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'
import Section3 from './Section3'
import Section4 from './Section4'
import Section5 from './Section5'
import Sitemap from './Sitemap'


const Home = () => {

  return (
    <div className='absolute top-[15%] outermost w-full h-full '>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Sitemap />
    </div>

  )
}

export default Home