import React from 'react'
import a from '../assets/a.png'
import b from '../assets/b.png'
import c from '../assets/c.png'
export default function Footer() {
  return (
    <div className='mt-[150px]'>
        <footer className='mb-[158px]'>
        <div className='container max-w-[1146px] flex justify-between items-center'>
        <p className='container  font-bold text-[60px]'>Get the right plan for future product.</p>
         <button className='w-[180px] h-[60px] bg-[#5454D4] rounded-[10px] text-white '>Yearly</button>
         <button className='w-[180px] h-[60px] bg-[#F7F7FB] rounded-[10px] text-black '>Monthly</button>
         
        </div>
        <div className=' container max-w-[1146px] mt-[82px] flex gap-[30px]'>
            <img src={a} alt="" />
            <img src={c} alt="" />
            <img src={b} alt="" />
        </div>
        </footer>
    </div>
  )
}
