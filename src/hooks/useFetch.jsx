import React, { useEffect, useState } from "react";


const useFetch = (url) => {

    const [data, setData] = useState([])
    
    useEffect(() => {
        if (!url) return;

        async function getImages()
        {
            try {

                let response = await fetch(url, {headers : {Authorization : `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`}})
                
                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(`HTTP ${response.status}: ${errorBody}`);
                }
                else {
                    const result = await response.json()
                    setData(result)
                }
            }
            catch (err){
                console.error(err)
            }
        }

        getImages()
    }, [url])

    return data
}

export default useFetch