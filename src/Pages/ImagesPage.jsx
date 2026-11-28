import React from "react";
import MasonryGallery from "../Components/MasonryGallery";
import useFetch from "../hooks/useFetch";
import Nav from "../Components/nav";
import Pagination from "@/Components/loading-ui/pagination";

const ImagesPage = (props) => {

    const url = `https://api.unsplash.com/search/photos?query=${props.type}&per_page=30`
    const [images, isLoading] = useFetch(url)

    return (
        <>
            <div className="px-12 lg:px-30 h-screen w-full flex flex-col gap-20 font-mono bg-(--bg)">
                <Nav/>
                <div>
                    <div className="mb-5 flex flex-col gap-1">
                        <h1 className="text-xl text-neutral-800 uppercase font-black font-mono leading-4"> {props.type} </h1>
                        <p className="text-[12px] tracking-tight">Curated by Unsplash</p>
                        {/* <h4 className="mt-3 text-[15px] text-neutral-800 tracking-tighter">From epic drone shots to inspiring moments in nature — enjoy the best <br /> background for your desktop or mobile.</h4> */}
                    </div>

                    <div className="mb-10 flex items-center flex-col w-full">
                        <MasonryGallery images={images.results || []} loading={isLoading}/>
                        <Pagination/>
                    </div>

                </div>
            </div>
        </>
    )
}


export default ImagesPage