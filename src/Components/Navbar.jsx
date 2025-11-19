import React from 'react'
import Logo from "../assets/Logo.svg"
export default function Navbar() {
  return (
    <div>
      <nav className='container  flex justify-between items-center mt-4 w-[1146px]'>
        <a href="#!">
            <img src={Logo} alt="" />
        </a>
        <ul className='flex gap-[49px] items-center font-bold'>
            <li>
                <a href="#!">Home</a>
            </li>
            <li>
                <a href="#!">Features</a>
            </li>
            <li>
                <a href="#!">Pricing</a>
            </li>
            <li>
                <a href="#!">Blog</a>
            </li>
        </ul>
        <button className='w-[211px] h-[60px] bg-[#FF7143] rounded-[10px] text-white'>Get Started</button>
      </nav>
    </div>
  )
}
