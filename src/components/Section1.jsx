import React from 'react'
import women from '../pictures/women.png'
import shade1 from '../pictures/shade1.png'
import shade2 from '../pictures/shade2.png'
import shade3 from '../pictures/shade3.png'
import shade4 from '../pictures/shade4.png'
const Section1 = () => {
    const userdata=[
  {
    image:shade1,
    title:'Women',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  },
   {
    image:shade2,
    title:'Men',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  },
   {
    image:shade3,
    title:'Kids',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  },
   {
    image:shade4,
    title:'Women',
    content:'Lorem ipsum dolor sit, amet consectetur adipisicing elit'
  }
 ]
  return (
    <section className='flex w-full h-2/3  gap-5  '>
            <div className='first w-[40%] h-full overflow-hidden bg-no-repeat bg-cover bg-center mix-blend-multiply ml-10' style={{ backgroundImage: `url(${women})` }}>
             
            <div className='w-full h-full flex flex-col justify-center items-center p-2 bg-black/50'>
              <h1 className='text-4xl text-white font-bold'>We Are Hexashop</h1>
              <p className='text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum eligendi autem nihil? Aperiam eos dicta ut. Laboriosam porro explicabo placeat.</p>
              <button className='p-3 text-2xl text-white border-4 mt-4 cursor-pointer'>Purchase Now</button>
            </div>
            </div>
            <div className='second w-[50%]  grid grid-cols-2 grid-rows-2 gap-5'>
              {userdata.map((elem,index)=>{
                return(
                  <div className='bg-cover bg-no-repeat mix-blend-multiply'  key={ index} style={{ backgroundImage: `url(${elem.image})` }}>
               <div className=' bg-black/50 flex flex-col justify-center items-center w-full h-full'>
                <h1 className='text-2xl text-white font-bold'>{elem.title}</h1>
                <p className='text-white p-2 text-center'>{elem.content}</p>
                <button className='border-3 p-2 text-white font-bold'>Discover More</button>
               </div>
               </div>
                )
              })}
            </div>
          </section> 
  )
}

export default Section1