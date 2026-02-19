import React from 'react'
import banner from '../../public/Banner.png'

const Banner = () => {
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
                <div className="w-full md:w1/2 mt-12 md:mt-32 order-2 md:order-1">
                    <div className='space-y-12'>
                        <h1 className='text-4xl font-bold'>Learn Smarter. Grow Faster. Build Your Future with Book<span className='text-pink-500'>Store</span></h1>
                        <p>BookStore is a modern online learning platform designed for students, developers, and lifelong learners.
                            We provide carefully curated books, practical courses, and structured learning paths to help you gain real-world skills, improve knowledge, and stay ahead in today’s competitive world.</p>
                        <label className="input validator w-full outline-none">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" placeholder="Email" required />
                        </label>
                        {/* <div className="validator-hint hidden">Enter valid email address</div> */}
                    </div>
                    <button className="btn btn-secondary mt-4">Secondary</button>
                </div>
                <div className="w-full md:w1/2 ordre-1 md:order-2 md:mt-0 mt-10">
                    <img src={banner} className='w-90 h-90 md:w-100 md:h-100 md:mt-25 md:ms-50' alt="banner-img" />
                </div>
            </div>
        </>
    )
}

export default Banner