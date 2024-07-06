'use client'
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
interface pathName {
    url?: string
    margin?:string
}
export default function NavItemHover( {url, margin}:pathName) {
    const [hidden, setHidden] = useState("hidden")
    const path = usePathname()
    useEffect(()=> {
      if (path === url) {
        setHidden("")
      }
      console.log(path, hidden)
    }, [])
  return (
    <span  className={`${hidden} ${margin ? margin : "ml-[13px]" } bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
    p-[1px]
      w-[29px] top-[58px] rounded-2xl absolute top-[60px`}>
        
      </span>
  )
}
