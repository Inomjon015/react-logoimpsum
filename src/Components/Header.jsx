import React from 'react'
import Hero from '../assets/Hero.png'
import Group from '../assets/Group.png'
import Group1 from '../assets/Group1.png'
import Group2 from '../assets/Group2.png'
import Group3 from '../assets/Group3.png'
import Group4 from '../assets/Group4.png'
export default function Header() {
    return (
        <div>
            <header className='container mt-[192px] flex justify-between w-[1146px] h-[644px]'>
                <div className=''>
                    <p className='max-w-[462px] text-[80px]  leading-[77px] font-bol'>Grow your
                        subscription
                        business
                    </p>
                    <p className='w-[459px] text-[#696871] mt-[30px]'>
                        Outcome-centered products that reduce churn, optimize pricing, and grow your subscription business end-to-end.
                    </p>
                     <button className='w-[211px] h-[60px] bg-[#5454D4] rounded-[10px] text-white mt-[50px]'>Get Started</button>
                </div>
                <div className='w-[610px] h-[644px] mb-[100px]'>
                    <img  src={Hero} alt="" />
                </div>
            </header>
            <div className='container w-[1146px] flex justify-between mt-[100px]'>
                <img className='h-[28px]' src={Group} alt="" />
                <img className='h-[28px]' src={Group1} alt="" />
                <img className='h-[28px]' src={Group2} alt="" />
                <img className='h-[28px]' src={Group3} alt="" />
                <img className='h-[28px]' src={Group4} alt="" />
            </div>
        </div>
    )
}
