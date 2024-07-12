import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <section className='w-screen flex bg-white justify-center'>
        <footer className='max-w-[1440px]  flex lg:flex-row flex-col xl:pr-3'>
            <div className='max-w-[1180px] flex lg:flex-row flex-col'>
            <section className='w-full flex flex-col  justify-center items-center h-[368px] gap-6 lg:gap-3 text-center lg:text-start'>
                <h1 className='text-2xl w-full font-medium'>Subscribe to Our Newsletter</h1>

                <div className='lg:min-w-[580px] w-[80%] lg:w-full h-[64px] flex items-center justify-between bg-white rounded-[10px] px-3
                '>
                    <label htmlFor="" className='w-full'>
                        <input type="email" name="newsletter"
                        placeholder='Your email Address'
                        className='w-full bg-transparent outline-none'
                        />
                    </label>
                    
                    {/*add your onClicl function below*/}
                    <button className='
                    bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded
                    max-w-[101px] w-full h-[35px] text-[#F0F0F0] font-medium
                    '>Subscribe</button>
                </div>
                <p className='w-[80%] lg:w-full text-lg'>{"You’ll get exclusive music updates, new releases, early event access, curated playlists, and insider news. Join now!"}</p>
            </section>
            

            <section className='w-full lg:h-[368px] flex lg:justify-end pt-10 lg:pt-24 
             text-start text-lg lg:gap-[12%]
            '>
                <div className='w-full lg:max-w-[90px] lg:h-[128px] flex flex-col justify-between'>
                    <Link href={"/"} className=''>
                        Home
                    </Link>

                    <Link href={"/create"} className=''>
                        Create
                    </Link>

                    <Link href={"/library"} className=''>
                        Library
                    </Link>

                    <Link href={"/explore"} className=''>
                        Explore
                    </Link>
                </div>

                <div className='w-full lg:max-w-[90px] lg:h-[128px] flex flex-col justify-between'>
                    <Link href={"/about"} className=''>
                        About
                    </Link>

                    <Link href={"/pricing"} className=''>
                        Pricing
                    </Link>

                    <Link href={"/careers"} className=''>
                        Careers
                    </Link>

                    <Link href={"/blogs"} className=''>
                        Blogs
                    </Link>
                </div>

                <div className='lg:max-w-[191px] lg:h-[128px] flex flex-col justify-between'>
                    <Link href={"/whats-new"} className=''>
                        What’s New 
                    </Link>

                    <Link href={"/help"} className=''>
                        Help
                    </Link>

                    <Link href={"/support"} className=''>
                        Support
                    </Link>

                    <Link href={"/terms-conditions"} className=''>
                        Terms & Conditions
                    </Link>
                </div>
            </section>
            </div>
        </footer>

        
    </section>
  )
}
