import React from "react";
import { useNavigate, useParams } from "react-router";
import bookmark from "../assets/bookmark-svgrepo-com.svg"
import plus from "../assets/plus-sign-stroke-rounded.svg"
import useFetch from "../hooks/useFetch";
import share from "../assets/share.svg"
import location from "../assets/location.svg"
import calendar from "../assets/calendar.svg"
import camera from "../assets/camera.svg"
import badge from "../assets/badge.svg"


const PopUp = (props) => {

    const icons = [bookmark, plus]
    const navigate = useNavigate()

    const statics = useFetch(`https://api.unsplash.com/photos/${props.image.id}/statistics`)
    const suggested_images = useFetch(`https://api.unsplash.com/search/photos?query=${props.image.alt_description}&per_page=15`)

    const handleDownload = async () => {
        const response = await fetch(props.image.urls.full);
        const blob = await response.blob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${props.image.slug}.jpg`;

        link.click();
        URL.revokeObjectURL(url);
    };

    let Details = [
        {
            id: `${props.image.id}-location`,
            icon: location,
            text: props.image.user.location
        },
        {
            id: `${props.image.id}-calendar`,
            icon: calendar,
            text: `Published on ${new Date(props.image.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
            })}`
        },
        {
            id: `${props.image.id}-camera`,
            icon: camera,
            text: `Image format ${props.image.height}/${props.image.width}`
        },
        {
            id: `${props.image.id}-badge`,
            icon: badge,
            text: `Free to use under the Unsplash License`

        }
    ]

    // console.log(suggested_images)

    return (
        <>
            <section className="fixed inset-0 w-full h-full flex justify-center items-center bg-black/50">

                <div 
                    onClick={() => navigate(-1)}
                    className="fixed top-5 right-5 z-50 bg-white h-8 w-8 rounded-none flex items-center justify-center cursor-pointer shadow-md border border-transparent hover:border-neutral-600 duration-200">
                    <img src={plus} className="rotate-45 h-6 w-6 object-contain"/>
                </div>

                <div className="rounded-none z-100 fixed bg-neutral-100 border border-neutral-300/80 w-[80%] h-screen mt-8 pb-10 flex flex-col gap-5 overflow-auto">

                    {/* top things */}
                    <header className="relative flex flex-row justify-between w-full px-6 py-4">
                        <div className="flex flex-row justify-center items-center gap-3">
                            <img className="h-7 w-7 object-cover rounded-full" src={props.image.user.profile_image.large} alt="" />
                            <p className="text-neutral-900 tracking-tighter font-bold font-mono text-[10px] lg:text-[13px]">{props.image.user.name}</p>
                        </div>

                        <div className="flex flex-row justify-center gap-3">
                            {icons.map(icon => (

                                <div key={icon} className="group border rounded-sm border-neutral-400 py-1 px-2 hover:border-neutral-950 duration-300 cursor-pointer flex justify-center items-center">
                                    <img className="h-4 opacity-40 group-hover:opacity-100 duration-300" src={icon} alt="" />
                                </div>

                            ))}
                            <button  
                                onClick={handleDownload}
                                className="bg-orange-600 font-mono px-4 py-1 text-neutral-50 cursor-pointer uppercase text-[12px] hover:bg-neutral-700 duration-300">Download</button>
                        </div>
                    </header>

                    {/* image */}
                    <div className="h-[80%] w-full relative flex justify-center items-center">
                        <img
                                src={props.image.urls.regular}
                                alt={props.image.description}
                                className="max-w-full max-h-full object-contain rounded-lg"
                        />
                    </div>

                    {/* bottom details 1*/}
                    <div className="relative flex flex-row items-center justify-between w-full px-10 py-2 font-mono">
                        <div className="flex flex-row gap-30">
                            <div>
                                <p className="text-[13px]">Views</p>
                                <p className="text-[16px] text-black font-bold">{statics?.views?.total.toLocaleString('en-US') ?? 0}</p>
                            </div>

                            <div>
                                <p className="text-[13px]">Downloads</p>
                                <p className="text-[16px] text-black font-bold">{statics?.downloads?.total.toLocaleString('en-US') ?? 0}</p>
                            </div>
                        </div>

                        <button className="font-mono h-8 px-4 py-0 text-neutral-600 border border-neutral-400 hover:border-neutral-900 cursor-pointer rounded-sm uppercase text-[12px] leading-none duration-300 flex flex-row items-center gap-2"> 
                            <img className="h-4" src={share} alt="" />
                            <span>Share</span>
                        </button>
                    </div>

                    {/* description */}
                    <div className="relative flex flex-col w-[80%] px-10 font-mono">
                        <p className="text-[13px] tracking-tight leading-5 text-black">{props.image.description || props.image.alt_description}</p>
                    </div>

                    {/* Image data */}
                    <div className="relative flex flex-col w-full px-10 py-0 font-mono text-[12px]">
                        {Details.map(item => (
                            <div key={item.id}>

                                {item.text &&
                                    <div className="flex items-center gap-2">
                                        <img className="h-4 opacity-40" src={item.icon} alt="" /> 
                                        <p>{item.text}</p>    
                                    </div>
                                }
                            </div>
                        ))}
                    </div>

                    {/* suggested Images */}
                    <div className="w-full">
                        
                    </div>
                </div>
            </section>
        </>
    )
}

export default PopUp