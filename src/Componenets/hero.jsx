import React, { useState } from "react"
import useResize from "../hooks/useHandleResize"
import useFetch from "../hooks/useFetch"
import Shuffle from "../helpers/shuffle"

const Hero = () => {

    const screenSize = useResize()
    let images = useFetch("https://api.unsplash.com/photos?per_page=30")
    images = Shuffle(images)

    return (
        <>

            <section className="relative w-full h-full top-0">

                    <div className="flex flex-col gap-10 items-center">
                        
                        {/* Headlines */}
                        <div className="flex flex-col items-center gap-4 text-center">
                            <h1 id="headline" className="uppercase text-neutral-700 font-bold leading-30">UNsplash</h1>
                            <p id="tagline" className="relative text-neutral-500 text-[11px] md:text-[14px] lg:text-[16px] tracking-tight">The internet’s source for visuals. Powered by creators everywhere.</p>
                        </div>

                        {/* Search */}
                        <div className="w-full flex justify-center items-center">
                            <div className="flex items-center border pl-3 gap-2 bg-neutral-100 border-gray-500/30 h-10 rounded-md overflow-hidden max-w-2xl w-full font-mono tracking-tighter">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
                                    <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
                                </svg>
                                <input type="text" placeholder="Search photos and illustrations" className="w-full h-full outline-none text-gray-600 placeholder-gray-400 text-sm" />
                            </div>
                        </div>

                        {/* images */}
                        <div className="columns-2 md:columns-3 gap-4">
                            {images.map((image) => (
                                <div key={image.id} className="mb-4 relative group cursor-pointer duration-500">
                                    <img
                                        src={image.urls.regular}
                                        alt={image.description}
                                        className="w-full rounded-xl"
                                    />

                                    <div>

                                    </div>

                                    <div className="absolute inset-0 bg-black/0 w-full h-full group-hover:bg-black/40 duration-500 rounded-xl">
                                        <div className="opacity-0 group-hover:opacity-100 flex absolute bottom-0 left-0 m-4 flex-row justify-center items-center gap-2 duration-500">
                                            <img className="h-7 w-7 object-cover rounded-full" src={image.user.profile_image.large} alt="" />
                                            <p className="text-neutral-100 tracking-tighter font-bold font-mono text-[10px] lg:text-[15px]">{image.user.name}</p>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                    </div>

            </section>

        </>
    )
}

export default Hero