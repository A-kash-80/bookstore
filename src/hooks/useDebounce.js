import { useEffect, useState } from "react";

const useDebounce = (value,delay)=> {
    const [debouncadValue,setDebouncedValue]=useState(value)
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setDebouncedValue(value)
        },delay)
        return ()=>clearTimeout(timer)
    },[value,delay])

  return debouncadValue
}

export default useDebounce