import React from "react";
import un from "../assets/unsplash.png"
import useResize from "../hooks/useHandleResize";



const Nav = () => {

    const screenSize = useResize()
    let Menu = ["Home", "Wallpapers", "Street Photography", "textures"]

    return (
        <>
            <header className="relative top-5 h-20 w-full flex items-center font-mono text-sm font-medium uppercase whitespace-nowrap">
                    {/* Desktop Navbar */}
                    <div className="hidden lg:flex w-full justify-between items-center">

                        <div className="flex flex-row gap-5 items-center"> 

                            {/* logo */}
                            <img className="h-6 w-6" src={un} alt="" />

                            <h3>/</h3>
                            <ul className="flex text-neutral-800 flex-row items-center justify-center gap-5 text-[12px]">
                                {Menu.map((item) => (
                                    <li key={item} className="cursor-pointer text-neutral-900 hover:text-cyan-600 divide-neutral-300" >{item}</li>
                                ))}
                            </ul>
                        </div>

                                
                        <div className="flex flex-row justify-end gap-3 items-center text-[12px]">
                            <button className="bg-cyan-600/70 px-5 py-2 text-cyan-100 cursor-pointer hover:bg-cyan-700 hover:text-neutral-100 duration-700">Log In</button>
                            
                            <button className="bg-neutral-300 px-4 py-2 text-neutral-800 cursor-pointer  border border-transparent hover:border-neutral-600 duration-500">Submit an image</button>
                        </div>

                    </div>

                    {/* Mobile Navbar */}
                    <div className="w-full lg:hidden flex flex-row justify-between">

                        <div className="flex justify-start"> 

                            {/* logo */}
                            <img className="h-6 w-6" src={un} alt="" />

                        </div>

                                
                        <div className="flex justify-end text-[12px]">
                             <button className="bg-cyan-600/70 px-5 py-2 text-cyan-100 cursor-pointer hover:bg-cyan-700 hover:text-neutral-100 duration-700">Log In</button>
                        </div>

                    </div>


            </header>
        </>
    )
}

export default Nav