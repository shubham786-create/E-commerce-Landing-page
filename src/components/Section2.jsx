import React from 'react'
import {Star, HeartPlus, ShoppingCart, MoveRight} from 'lucide-react'

const Section2 = () => {
      const userdata=[
    {
      image:"https://images.unsplash.com/photo-1621335829175-95f437384d7c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title:"Classic Spring",
      price:'120.00'
    },
    {
      image:'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title:'Classic Winter',
      price:'150.00'
    },
    {
      image:'https://images.unsplash.com/photo-1675668363014-e1251e6fadc5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8',
      title:'Classic Summer',
      price:'130.00'
    }
  ]
 
  return (
      <section className='w-full  '>
        <h1 className='ml-12 mt-8 text-3xl font-bold'>Men's Latest</h1>
        <p className='ml-11 p-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, illum iusto. Laboriosam ab blanditiis animi</p>
        <div className='flex w-full gap-4 items-center justify-center'>
        {userdata.map((elem, index)=>{
          return( 
          <div key={index} className=' w-[30%] h-180  overflow-hidden bg-black/50 text-white '>
          <img className='w-full h-[80%] object-cover ' src={elem.image}/>
          <div className='flex justify-between p-2 items-center'>
            <h1 className='text-2xl'>{elem.title}</h1>
            <div>
            {userdata.map((elem,index)=>{
             return <Star key={index} color='orange' className='inline' />
            })}
            </div>
          </div>
          <div className='flex justify-between p-3'>
            <p className='text-xl'>${elem.price}</p>
            <p className='flex gap-2  justify-between'><HeartPlus /><ShoppingCart /></p>
          </div>
        </div>
          )
        })}
        <p className='bg-black/70 p-4 rounded-full'><MoveRight color='white'  /></p> 
        </div>
      </section> 
  )
}

export default Section2