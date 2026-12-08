import Image from 'next/image'
import React from 'react'
import { Button } from '../ui/button'

export default function Landing() {

    const toolList = [
        {
            id: 1,
            label: "SEO Optimization",
            src: "/seo.png"
        },
        {
            id: 2,
            label: "Google Ads",
            src: "/google-ads.png"
        },
        {
            id: 3,
            label: "Meta Ads",
            src: "/meta-ads.png"
        },
        {
            id: 4,
            label: "Google Cloud",
            src: "/google-cloud.png"
        },
        {
            id: 5,
            label: "AWS",
            src: "/aws.png"
        },
        {
            id: 6,
            label: "Docker",
            src: "/docker.png"
        }
    ]
    return (
        <div className="w-full">
            <Image src={"/maina.gif"} alt='Rayvoid-main-landing-page-background' className='w-full h-full object-cover absolute z-[-500]' width={1000} height={1000} />
            <div className="w-full grid items-center justify-center h-screen ">
                <div className="right w-full flex  absolute right-0 bottom-12  items-end justify-between px-2 md:px-8 gap-8 text-white bottom-0 ">
                    <div data-scroll-reveal className="main-landing-content   font-medium text-white text-start max-w-[650px] grid gap-6">
                        <h1 className="heading font-medium text-5xl ">
                            Website <span >Development</span> App Development, <span>SEO &  Digital Marketing</span>   Services in Siliguri
                        </h1>
                        <div className="heading-desck font-sm ">
                            <p>RAYVOID helps businesses in Siliguri and nearby regions grow with custom website development, local SEO, Google Ads, social media marketing and scalable web app solutions.</p>
                        </div>
                    </div>
                    <div data-scroll-reveal className="grid   max-w-[400px] gap-4">
                        <div className="desc bg-white/10 backdrop-blur-3xl p-3 text-white ">
                            <p>Thoughtful web design, SEO strategy and digital marketing systems built to help businesses grow visibility and revenue online.</p>
                        </div>
                        <div className="notify-button flex gap-2 bg-black  text-[14px] py-1 px-4 items-center text-white justify-between">
                            <p>SEO agency and digital growth partner in Siliguri</p>
                            <Button className={'bg-transparent text-white border-white '} >See services</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
