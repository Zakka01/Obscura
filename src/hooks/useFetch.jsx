import React, { useEffect, useState } from "react";


const useFetch = (url) => {

    const [data, setData] = useState([])
    
    useEffect(() => {

        async function getImages()
        {
            let response = await fetch(url, 
                {
                    headers :  {
                        Authorization : `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`
                    }
                }
            )
            const result = await response.json()

            if (!response.ok) {
                throw new Error(
                    `HTTP ${response.status}: ${JSON.stringify(result)}`
                );
            }
            
            setData(result)
        }

        getImages()

    }, [url])
    
    
    return data
}

export default useFetch