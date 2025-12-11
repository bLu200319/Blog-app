import assets from '@/assets/assets'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export const Sidebar = () => {
       return (
        <div className='flex flex-col bg-slate-100'>
            <div className='px-2 sm:pl-14 py-3 border border-black'>
                <Image src={assets.blog_logo2} width={120} alt='' />
            </div>
            <div className='w-28 sm:w-80 h-[100vh] relative py-12 border border-black '>
                <div className='w-[50%] sm:w-[80%] absolute right-0 '>
                    <Link href='admin/addproduct' className='flex items-center border border-black gap-3 font-medium px-3 py2 bg-white shadow-[-5px_5px_0px_#000000]'>
                        <Image src={assets.add_icon} alt='' width={28} /><p className='font-28 hover:bold'>Add blogs</p>
                    </Link>
                    <div>
                    <Link href='admin/bloglist' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py2 bg-white shadow-[-5px_5px_0px_#000000]'>
                        <Image src={assets.blog_icon2} alt='' width={28} /><p className='font-28 hover:bold'>blog lists</p>
                    </Link>
                    <Link href='admin/subscriptions' className='mt-5 flex items-center border border-black gap-3 font-medium px-3 py2 bg-white shadow-[-5px_5px_0px_#000000]'>
                        <Image src={assets.email_icon} alt='' width={28} /><p className='font-28 hover:bold'>Subscriptions</p>
                    </Link>
                </div>
            </div>
        </div>
    )
} 

export default Sidebar