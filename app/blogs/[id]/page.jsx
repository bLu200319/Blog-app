'use client'
import assets, { blog_data } from '@/assets/assets';
import React, { useState } from 'react'
import { useEffect } from 'react';
import Image from 'next/image';
import Footer from '@/components/Footer';
import Link from 'next/link';

const page = ({params}) => {

    const [data,setData] = useState(null);

    const fetchBlogData = () =>{
        for(let i=0;i<blog_data.length;i++){
            if(Number(params.id)===blog_data[i].id){
                 setData(blog_data[i]);  
                
                 console.log(blog_data[i]);
                  break;
            }
        }
    }

     useEffect(()=>{
        fetchBlogData();
    },[])
    return (data?<>
        <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
         <div className='flex justify-between items-center'>
            <Link href={'/'}>
           <Image src={assets.blog_logo2} width={55} alt='' className='w-[55px] sm:w-auto'/>
           </Link>
            <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] active:bg-gray-600'>

                Get started <Image src={assets.arrow} alt='' width={18}/>
            </button>
         </div>
         <div className='text-center my-24'>
             <h1 className='text-2xl sm:text-5xl font-demibold max-w-[700px] mx-auto'>{data.title}</h1>
             <Image className='mx-auto my-6 border border-white rounded-full' src={data.author_img} width={60} height={60} alt=''/>
             <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>

         </div>
        </div>
        <div className="mx-5 max-w-[800px] md:mx-auto" > 
            <Image className='boarder-4 border-white mx-auto' src={data.image} width={600} height={520} alt=''/>
            <h1 className='my-8 text-[26px] font-semibold mx-auto'>Introduction:</h1>
             <p>{data.description}</p>
            <p className='my-5 text-[17px] font-semibold '>Step 1: Self reflection and goal setting</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
            <p className='my-5 text-[17px] font-semibold '>Step 2: Self reflection and goal setting</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
            <p className='my-5 text-[17px] font-semibold '>Step 3: Self reflection and goal setting</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
              <p className='my-5 text-[17px] font-semibold '>conclusion:</p>
            <p className='my-3 text-[13px]'>before you can manage your lifestyle, you must have a clear understanding of what you want to achive, start by reflectingon your values,aspiration and long-term goals.</p>
           <div className='my-24'>
            <p className='text-black font font-semibold my-4'>Share this article on social media</p>
            <div className='flex mx-1'>
                <Image src={assets.facebook_icon} alt='rounded image' className='rounded-full object-cover' width={40} />
                            <Image src={assets.google_icon} alt=' rounded image' className='rounded-full object-cover' width={40} />
                            <Image src={assets.email_icon} alt='rounded image' className='rounded-full object-cover' width={40} />
            </div>

           </div>

        </div>
        <Footer/>
        </>:<></>
        
    )}

export default page