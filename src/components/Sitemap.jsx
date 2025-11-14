import React from 'react'
import logo from '../pictures/logo.svg'
import { Link } from 'react-router-dom'

const Sitemap = () => {
  return (
    <section className='flex justify-between gap-2 mt-10 bg-black/75 text-white h-62'>
        <div className="first flex flex-col justify-between p-2 items-start">
            <div className='flex items-center gap-2'>
                <img className='' src={logo} />
                <h1 className='font-bold text-xl'>HEXASHOP<br /><span className='font-normal text-lg text-gray-300' >ONLINE SHOPPING</span></h1>
            </div>
            <p><span className='text-xl font-bold'>Address :</span> Red Fort , New Delhi</p>
             <p><span className='text-xl font-bold'>E-mail :</span> Example@gmail.com</p>
              <p><span className='text-xl font-bold'>Phone :</span>+91-84392-04939</p>
        </div>
        <div className="second flex flex-col p-2 items-start">
            <h1 className='font-bold text-xl mb-5'>Shopping and Categories</h1>
            <Link to='/men'className='my-2'>Men's Shopping</Link>
            <Link to='/women'className='my-2'>Women's Shopping</Link>
            <Link to='/kids'className='my-2'>Kid's Shopping</Link>
        </div>
        <div className="third flex flex-col p-2 items-start">
            <h1 className='font-bold text-xl mb-5'>Useful Links</h1>
            <Link to='/' className='my-2'>Homepage</Link>
            <Link to='/about' className='my-2'>About Us</Link>
            <Link to='/contact' className='my-2'>Contact Us</Link>
        </div>
        <div className="fourth flex flex-col p-2 items-start">
               <h1 className='font-bold text-xl mb-5'>Help & Information</h1>
            <Link to='/men' className='my-2'>FAQ's</Link>
            <Link to='/women' className='my-2'>Shipping</Link>
            <Link to='/kids' className='my-2'>Tracking Id</Link>
        </div>
    </section>
  )
}

export default Sitemap