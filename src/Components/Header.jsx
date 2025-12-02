import React, { useEffect } from 'react'
import Hero from '../assets/Hero.png'
import Group from '../assets/Group.png'
import Group1 from '../assets/Group1.png'
import Group2 from '../assets/Group2.png'
import Group3 from '../assets/Group3.png'
import Group4 from '../assets/Group4.png'
import Content from '../assets/Content.png'
import Content2 from '../assets/Content2.png'
import Icon1 from '../assets/Icon1.png'
import Icon2 from '../assets/Icon2.png'
import Icon3 from '../assets/Icon3.png'
import AOS from 'aos'
import "aos/dist/aos.css";


export default function Header() {
    useEffect(() => {
        AOS.init({ duration: 1000 })
    }, [])
    return (
        <div>

            <header className='container mt-[192px] flex justify-between w-[1146px] h-[644px]'>
                <div className=''>


                    <div data-aos="fade-up"
                        data-aos-anchor-placement="top-center">
                        <p className='max-w-[462px] text-[80px]  leading-[77px] font-bold'>Grow your
                            subscription
                            business
                        </p>
                    </div>
                    <div data-aos="fade-up"
                        data-aos-anchor-placement="top-center">
                        <p className='w-[459px] text-[#696871] mt-[30px]'>
                            Outcome-centered products that reduce churn, optimize pricing, and grow your subscription business end-to-end.
                        </p>
                    </div>
                    <div data-aos="fade-up"
                        data-aos-anchor-placement="top-center">
                        <button className='w-[211px] h-[60px] bg-[#5454D4] rounded-[10px] text-white mt-[50px]'>Get Started</button>
                    </div>

                </div>
                <div className='w-[610px] h-[644px] mb-[100px]'>
                    <div data-aos="fade-left"><img src={Hero} alt="" /></div>
                    
                </div>
            </header>
            <div className='container w-[1146px] flex justify-between mt-[100px]'>
                <img className='h-[28px]' src={Group} alt="" />
                <img className='h-[28px]' src={Group1} alt="" />
                <img className='h-[28px]' src={Group2} alt="" />
                <img className='h-[28px]' src={Group3} alt="" />
                <img className='h-[28px]' src={Group4} alt="" />
            </div>
            <div className='flex justify-between items-center container max-w-[1146px] mt-[160px]'>
                <div>
                    
                    <img src={Content} alt="" />
                </div>
                <div className=''>
                    <p className='max-w-[556px] text-black text-[50px] font-bold'>Subscription index</p>
                    <div data-aos="fade-up"
                        data-aos-anchor-placement="top-center">
                        <p className='max-w-[459px] text-[20px] text-[#696871] mt-[30px] mb-[30px]'>A daily dataset to keep you up to date on subscription market trends and what's happening in your vertical.</p>
                        <a className='text-[#5454D4] font-bold  ' href="#!">Learn more</a>
                    </div>

                </div>
            </div>

            <div className='container max-w-[1146px] flex justify-between items-center mt-[200px]'>
                <div >
                    <p className='max-w-[556px] font-bold text-[50px] text-black '>In-depth metrics</p>
                    <div data-aos="fade-up"
                        data-aos-anchor-placement="top-center">
                    <p className='max-w-[456px] text-[#696871] text-[20px] mt-[30px] mb-[30px]'>Accurate, real-time reporting at your fingertips. Getting data has never been easier.</p>
                    <a className='text-[#5454D4] font-bold' href="#!">Learn more</a>
                    </div>
                </div>
                <div>
                    <img src={Content2} alt="" />
                </div>
            </div>

            <div className='container max-w-[1146px] flex items-center justify-between text-center mt-[138px]'>
                <div className=''>
                    <img src={Icon1} alt="" />
                    <p className='max-w-[300px] text-[24px] text-black font-bold mt-[7px] mb-[20px]'>Benchmarks</p>
                    <p className='max-w-[307px] text-[#696871] '>See how you stack up against comparable companies in similar stages.</p>
                </div>
                <div className=''>
                    <img src={Icon2} alt="" />
                    <p className='max-w-[300px] text-[24px] text-black font-bold mt-[-1px] mb-[20px]'>Pricing Audit</p>
                    <p className='max-w-[307px] text-[#696871] '>Benchmark the health of your monetization and pricing strategy.</p>
                </div>
                <div className=''>
                    <img src={Icon3} alt="" />
                    <p className='max-w-[180    px] text-[24px] text-black font-bold mt-[7px] mb-[20px]'>Retention Audit</p>
                    <p className='max-w-[307px] text-[#696871] '>Audit where revenue leakage exists and where you can increase retention.</p>
                </div>
            </div>

        </div>
    )
}
