import React from 'react'
import {Star, HeartPlus, ShoppingCart, MoveRight} from 'lucide-react'

const Section3 = () => {
      const userdata=[
    {
      image:"https://images.unsplash.com/photo-1552874869-5c39ec9288dc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title:"Classic Spring",
      price:'120.00'
    },
    {
      image:'https://images.unsplash.com/photo-1564595008584-6f620a80b029?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title:'Classic Winter',
      price:'150.00'
    },
    {
      image:'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title:'Classic Summer',
      price:'130.00'
    }
  ]
 
  return (
      <section className='w-full  '>
        <h1 className='ml-12 mt-8 text-3xl font-bold'>Women's Latest</h1>
        <p className='ml-11 p-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, illum iusto. Laboriosam ab blanditiis animi</p>
        <div className='flex w-full gap-4 items-center justify-center'>
        {userdata.map((elem, index)=>{
          return( 
          <div key={index} className=' w-[30%] h-180  overflow-hidden bg-black/50 text-white '>
          <img className='w-full h-[80%] object-cover' src={elem.image}/>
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

export default Section3