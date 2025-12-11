import assets from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
   return (
      <div className='flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center '>
        <Link href={'/'}>
         <Image src={assets.blog_logolight} alt=''  width={90} />
        </Link>
         <p className='text-sm text-white'>All right reserved. copyright @blogger</p>
         <div className='flex gap-2'>
            <Image src={assets.facebook_icon} alt='rounded image' className='rounded-full object-cover' width={40} />
            <Image src={assets.google_icon} alt=' rounded image' className='rounded-full object-cover' width={40} />
            <Image src={assets.email_icon} alt='rounded image' className='rounded-full object-cover' width={40} />
         </div>
      </div>
   )
}

export default Footer 