import React from 'react'
import logo from '../pictures/logo.svg'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <div className='absolute top-0 flex justify-between  w-full p-2 h-fit bg-gray-200'>
    <div className='flex gap-2 items-center'>
        <img src={logo} className='' />
        <h3 className='font-bold text-xl'>HEXASHOP<br /><span className='text-gray-600 font-medium text-sm'>ONLINE SHOPPING</span></h3>
    </div>
    <div className='hidden lg:flex gap-2 justify-between w-[60%] p-2 capitalize items-center text-2xs'>
        <Link to='/'>Home</Link>
        <Link to='/men'>Men's</Link>
        <Link to='/women'>Women's</Link>
        <Link to='/kids'>Kid's</Link>
        <Link to='/about'>About</Link>
        <Link to='/'>Contact Us</Link>
        <Link to='/signUp'>Sign Up</Link>
    </div>
   </div>
  )
}

export default Navbar