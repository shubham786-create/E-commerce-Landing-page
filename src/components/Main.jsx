import React from 'react'
import Navbar from './Navbar'

import Home from './Home'
import {Routes, Route} from 'react-router-dom'

const Main = () => {
 const arr=[1,2,3,4,5,6,7,8,9,10,11,12];

 
  return (
    <>
  <div className="flex gap-0 w-full items-stretch justify-between h-screen">
  {arr.map((elem) => (
    <div key={elem} className="w-[7%] h-1100 bg-red-100 items-stretch"></div>
  ))}
  <Navbar />
</div>

      <Routes>
           <Route path='/' element={<Home />}/>
           <Route path='/about' element={<Home />} />
           <Route path='/men' element={<Home />} />
           <Route path='/women' element={<Home />} />
           <Route path='/kids' element={<Home />} />
           <Route path='/contact' element={<Home />} />
           <Route path='/signUP' element={<Home />} />
         </Routes>
    </>
  )
}

export default Main