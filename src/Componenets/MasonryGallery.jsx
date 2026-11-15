import React, { useState } from "react"
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router"
import PopUp from "./imagePopUp"



const MasonryGallery = (props) => {

    const navigate = useNavigate()
    const location = useLocation()
    
    return (
        <div className="max-h-[200rem] overflow-hidden mb-20 [mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)]">
            <div className="columns-2 md:columns-3 gap-4 ">
                {props.images.map((image) => (
                    <div 
                        key={image.id}
                        className="mb-4 relative group cursor-pointer duration-500 border border-neutral-300"
                        onClick={() =>
                                navigate(`/Image/${image.slug}`, {
                                state: {
                                    backgroundLocation: location,
                                    image: image
                                }
                        })}>
                        <img
                            src={image.urls.regular}
                            alt={image.description}
                            className="w-full"
                        />

                        <div className="absolute inset-0 bg-black/0 w-full h-full group-hover:bg-black/40 duration-500">
                            <div className="opacity-0 group-hover:opacity-100 flex absolute bottom-0 left-0 m-4 flex-row justify-center items-center gap-2 duration-500">
                                <img className="h-7 w-7 object-cover rounded-full" src={image.user.profile_image.large} alt="" />
                                <p className="text-neutral-100 tracking-tighter font-bold font-mono text-[10px] lg:text-[15px]">{image.user.name}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default MasonryGallery