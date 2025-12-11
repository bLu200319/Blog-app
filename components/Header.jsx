import Image from 'next/image'
import assets from '@/assets/assets'
import React from 'react'

const Header = () => {
    return (
        <div className='py-5 px-5 md:px-12 lg:px-28'>
            <div className='flex justify-between items-center'>
                <Image src={assets.blog_logo2} width={55} alt='' className='w-[55px] sm:w-auto' />
                <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000] active:bg-gray-600'>Get started<Image src={assets.arrow} width={18} alt='' className='w-[110px] sm:w-auto' /></button>
            </div>
            <div className='text-center my-8 '>
                <h4 className='text-3xl sm:text-5xl font-small'>Latest Blogs</h4>
                <p className='mt-10 max-w-[740px] m-auto text-xs sm:text-base'> A blog is an online platform, typically a website, where an individual or a group of writers shares their thoughts, knowledge, experiences, or updates on a specific subject or a variety of topics. It functions like an ongoing diary or journal, often featuring regularly updated entries, known as posts, which can include text, images, videos, and links, allowing readers to engage through comments and discussions.</p>
                <form className='flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black shadow-[-7px_7px_0px_#000000]'>
                    <input type="email" placeholder='Please enter your email' className='pl-4 outline-none' />
                    <button className='border-1 border-black py-4 px-4 sm:px-8 active:bg-gray-600 active:text-white active:bg-gray-600'>Subscribe</button>
                </form>
            </div>
        </div>
    )
}

export default Header 