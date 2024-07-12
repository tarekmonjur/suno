'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
interface NavIconProp {
  iconName?: 'Home' | 'Create' | 'Library' | 'Explore' | 'Login'
  path?: string
}
export default function NavIcon({iconName, path}:NavIconProp){
  const [hidden, setHidden] = useState("hidden")
  const [activeLink, setActiveLink] = useState("")
  const [dropDownOpen, setDropDownOpen] = useState<boolean>(false)
  const handleDropDownLibrary = ()=> {
    setDropDownOpen(!dropDownOpen)
  }

    const activePath = usePathname()
    useEffect(()=> {
      if (activePath === path) {
        setHidden("")
        setActiveLink("bg-gradient-to-r bg-clip-text text-transparent from-[#E2335E] via-[#3E41F1] to-[#24AFD4]")
      } else {setActiveLink("text-black")}
      console.log(activeLink);
      
    }, [])



  const svgIcons:Record<string, JSX.Element> = {
    Home : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 17C14.2005 17.6224 13.1503 18 12 18C10.8498 18 9.79953 17.6224 9 17" stroke="url(#paint0_linear_624_597)" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M2.35139 13.2135C1.99837 10.9162 1.82186 9.76763 2.25617 8.74938C2.69047 7.73112 3.65403 7.03443 5.58114 5.64106L7.02099 4.6C9.41829 2.86667 10.617 2 12 2C13.3831 2 14.5817 2.86667 16.979 4.6L18.4189 5.64106C20.346 7.03443 21.3096 7.73112 21.7439 8.74938C22.1782 9.76763 22.0017 10.9162 21.6486 13.2135L21.3476 15.1724C20.8472 18.4289 20.5969 20.0572 19.429 21.0286C18.2611 22 16.5537 22 13.1388 22H10.8612C7.44634 22 5.73891 22 4.571 21.0286C3.40309 20.0572 3.15287 18.4289 2.65243 15.1724L2.35139 13.2135Z" stroke="url(#paint1_linear_624_597)" stroke-width="1.5" stroke-linejoin="round"/>
    <defs>
    <linearGradient id="paint0_linear_624_597" x1="14.7269" y1="17.3298" x2="9.40192" y2="17.3298" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    <linearGradient id="paint1_linear_624_597" x1="21.0898" y1="8.59506" x2="3.33975" y2="8.59506" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    </defs>
    </svg>,
    Create : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.08938 14.999C5.71097 14.1484 5.5 13.2021 5.5 12.2049C5.5 8.50135 8.41015 5.49902 12 5.49902C15.5899 5.49902 18.5 8.50135 18.5 12.2049C18.5 13.2021 18.289 14.1484 17.9106 14.999" stroke="#232323" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 1.99902V2.99902" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 11.999H21" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M3 11.999H2" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M19.0704 4.92773L18.3633 5.63484" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M5.6368 5.63582L4.92969 4.92871" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14.517 19.3055C15.5274 18.9786 15.9326 18.0538 16.0466 17.1236C16.0806 16.8458 15.852 16.6152 15.572 16.6152L8.47686 16.6154C8.18726 16.6155 7.95468 16.8612 7.98926 17.1488C8.10091 18.0771 8.38271 18.7553 9.45346 19.3055M14.517 19.3055C14.517 19.3055 9.62972 19.3055 9.45346 19.3055M14.517 19.3055C14.3955 21.2505 13.8338 22.0207 12.0068 21.9991C10.0526 22.0352 9.60304 21.0831 9.45346 19.3055" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>,
    Library : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 3H20" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 10H15" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 17H9" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.25 19C18.25 20.6569 16.8509 22 15.125 22C13.3991 22 12 20.6569 12 19C12 17.3431 13.3991 16 15.125 16C16.8509 16 18.25 17.3431 18.25 19ZM18.25 19V10C18.6667 10.6 19 13.12 22 13.6" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>,
    library : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 3H20" stroke="url(#paint0_linear_1312_1468)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 10H15" stroke="url(#paint1_linear_1312_1468)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 17H9" stroke="url(#paint2_linear_1312_1468)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.25 19C18.25 20.6569 16.8509 22 15.125 22C13.3991 22 12 20.6569 12 19C12 17.3431 13.3991 16 15.125 16C16.8509 16 18.25 17.3431 18.25 19ZM18.25 19V10C18.6667 10.6 19 13.12 22 13.6" stroke="url(#paint3_linear_1312_1468)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <defs>
    <linearGradient id="paint0_linear_1312_1468" x1="19.1808" y1="3.32975" x2="3.20578" y2="3.32975" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    <linearGradient id="paint1_linear_1312_1468" x1="14.4083" y1="10.3298" x2="2.87084" y2="10.3298" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    <linearGradient id="paint2_linear_1312_1468" x1="8.68141" y1="17.3298" x2="2.46891" y2="17.3298" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    <linearGradient id="paint3_linear_1312_1468" x1="21.5449" y1="13.957" x2="12.6699" y2="13.957" gradientUnits="userSpaceOnUse">
    <stop stop-color="#24AFD5"/>
    <stop offset="0.510417" stop-color="#3E41F1"/>
    <stop offset="1" stop-color="#E2335E"/>
    </linearGradient>
    </defs>
    </svg>,
    
    Explore : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.4014 8.29796L15.3213 7.32465C16.2075 7.02924 16.6507 6.88153 16.8846 7.11544C17.1185 7.34935 16.9708 7.79247 16.6753 8.67871L15.702 11.5986C15.1986 13.1088 14.9469 13.8639 14.4054 14.4054C13.8639 14.9469 13.1088 15.1986 11.5986 15.702L8.67871 16.6753C7.79247 16.9708 7.34935 17.1185 7.11544 16.8846C6.88153 16.6507 7.02924 16.2075 7.32465 15.3213L8.29796 12.4014C8.80136 10.8912 9.05306 10.1361 9.59457 9.59457C10.1361 9.05306 10.8912 8.80136 12.4014 8.29796Z" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.0001 12L11.9937 12.0064" stroke="#232323" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>    
    
    
  }
  return (
    <span id="dropdown-pr" 
    onMouseEnter={iconName === "Library" ? handleDropDownLibrary : function(){}}
    className='bg--700 max-w-[111px] w-full flex items-center justify-center relative'>
    <Link id='custom-nav-hover' href={path || "/"} className='flex justify-between gap-2'>
      {
      // when all the gradient icon available for active page then the conditonal rending of svg should be change currently i have only 1 active gradient icon which is library's page  
      activePath === 'library' ? svgIcons["library"] : svgIcons[iconName as string || "home"] || ""}
      <span className='relative' id="library-hover">
      <p className={`${activeLink} text-[18px]`}>{iconName || "Home"}</p>
      {iconName !== "Library" && 
      <hr className={`${hidden} bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
      absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl
      `}/>}

      </span>
    </Link>

    {iconName === "Library" && 
        <>
        <span id='dropdown' className={`absolute  top-[36px] right-[34px]
          ${!dropDownOpen ? "hidden" : ""}
          `}>
        <svg width="15" height="8" viewBox="0 0 15 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.5 0L0 8H15L7.5 0Z" fill="url(#paint0_linear_1312_1493)"/>
<defs>
<linearGradient id="paint0_linear_1312_1493" x1="14.3173" y1="2.63802" x2="1.00481" y2="2.63802" gradientUnits="userSpaceOnUse">
<stop stop-color="#24AFD5"/>
<stop offset="0.510417" stop-color="#3E41F1"/>
<stop offset="1" stop-color="#E2335E"/>
</linearGradient>
</defs>
        </svg>
        </span>

      <span id='dropdown' className={`
      ${!dropDownOpen ? "hidden" : ""} top-[58px] left-[-30px]
      absolute bg-white w-[181px] h-[184px]
      text-[#232323] font-medium  flex-col px-5 pt-5 space-y-[14px] bg-opacity-95 z-30
      rounded-b-lg rounded-tb-lg
      `}>
          <Link href={"/songs"} id="custom-nav-hover" className='flex items-center relative'>
            <p className='text-[18px]'>Songs</p>
            <hr className={`bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
      absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl hidden
      `}/>
          </Link>

          <Link href={"/playlist"} id="custom-nav-hover" className='flex items-center relative'>

          <p className='text-[18px]'>Playlist</p>
          <hr className={`bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
      absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl hidden
      `}/>
          </Link>


          <Link href={"/following"} id="custom-nav-hover" className='flex items-center relative'>
            
            <p className='text-[18px]'>Following</p>
            <hr className={`bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
      absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl hidden
      `}/>
          </Link>


          <Link href={"/followers"} id="custom-nav-hover" className='flex items-center relative'>
            <p className='text-[18px]'>Followers</p>
            <hr className={`bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
      absolute p-[1px] w-[30px] border-none -bottom-[4px] left-[2px] rounded-2xl hidden
      `}/>
          </Link>
      </span>
        </>
      }
  </span>
  )
}


interface mobileNavOption {
  isLoggedIn?: boolean
}
export function MobileNav({isLoggedIn = false}:mobileNavOption){
  const [hamBurgerClicked, setHamBurgerClicked] = useState<boolean>(false)
  const handleClick = () => {
    // if (!hamBurgerClicked) {
    //     setHamBurgerClicked(true)
    // }
  }


return(
  <>
    <section className='w-full justify-end items-center space-x-6 flex lg:hidden pr-7'>
        
        <span className='text-black rounded flex justify-center items-center w-[65px] h-[35px] 

        border inner'>
          <img src="uk.png" className='w-4 h-4 rounded-full' alt="" />
          <select name="Lang" id="" className='bg-transparent pb-[1px] outline-none font-medium text-[12px] w-[40px]'>
            <option value="EN">EN</option>
          <option value="ESP">ESP</option>
        </select>
        </span>

        {isLoggedIn &&
         <span 
         id='profile-icon-parent' className='bg-gradient-to-r from-[#24AFD4] via-[#3E41F1] to-[#E2335E]
         rounded-full max-w-7 max-h-7 w-full h-full flex items-center justify-center relative
         '>
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.78256 11.8843C2.68218 12.5293 -0.20294 13.8463 1.55429 15.4942C2.41269 16.2992 3.36871 16.875 4.57067 16.875H11.4293C12.6313 16.875 13.5873 16.2992 14.4457 15.4942C16.2029 13.8463 13.3178 12.5293 12.2174 11.8843C9.63704 10.3719 6.36293 10.3719 3.78256 11.8843Z" stroke="#F0F0F0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M11.5 4.625C11.5 6.558 9.93296 8.125 8 8.125C6.067 8.125 4.5 6.558 4.5 4.625C4.5 2.692 6.067 1.125 8 1.125C9.93296 1.125 11.5 2.692 11.5 4.625Z" stroke="#F0F0F0" stroke-width="1.5"/>
            </svg>

            <span id="profile-icon" className={`absolute top-[30px] hidden`}>
               <svg width="15" height="8" viewBox="0 0 15 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.5 0L0 8H15L7.5 0Z" fill="url(#paint0_linear_1312_1406)"/>
<defs>
<linearGradient id="paint0_linear_1312_1406" x1="14.3173" y1="2.63802" x2="1.00481" y2="2.63802" gradientUnits="userSpaceOnUse">
<stop stop-color="#24AFD5"/>
<stop offset="0.510417" stop-color="#3E41F1"/>
<stop offset="1" stop-color="#E2335E"/>
</linearGradient>
</defs>
                 </svg>


            </span>
          <div id='profile-icon' className={`hidden absolute bg-white w-[181px] h-[184px]
          text-[#232323]  flex-col top-[44px] px-4 pt-5 space-y-[14px] bg-opacity-95 z-30
          rounded-b-lg rounded-tb-lg
          `}>
              <Link href={"/profile"} className='flex items-center gap-[6px]'>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.48131 12.9013C4.30234 13.6033 1.21114 15.0367 3.09389 16.8305C4.01359 17.7066 5.03791 18.3333 6.32573 18.3333H13.6743C14.9621 18.3333 15.9864 17.7066 16.9061 16.8305C18.7888 15.0367 15.6977 13.6033 14.5187 12.9013C11.754 11.2551 8.24599 11.2551 5.48131 12.9013Z" stroke="#141B34" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M13.75 5.41669C13.75 7.48775 12.0711 9.16669 10 9.16669C7.92893 9.16669 6.25 7.48775 6.25 5.41669C6.25 3.34562 7.92893 1.66669 10 1.66669C12.0711 1.66669 13.75 3.34562 13.75 5.41669Z" stroke="#141B34" stroke-width="1.5"/>
                </svg>
                <p className='text-[18px]'>Profile</p>
              </Link>

              <Link href={"/notification"} className='flex items-center gap-[6px]'>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.29864 9.57585C4.23741 10.7392 4.3078 11.9775 3.26844 12.757C2.7847 13.1199 2.5 13.6892 2.5 14.2939C2.5 15.1257 3.1515 15.8334 4 15.8334H16C16.8485 15.8334 17.5 15.1257 17.5 14.2939C17.5 13.6892 17.2153 13.1199 16.7316 12.757C15.6922 11.9775 15.7626 10.7392 15.7013 9.57585C15.5418 6.54355 13.0365 4.16669 10 4.16669C6.96347 4.16669 4.45823 6.54354 4.29864 9.57585Z" stroke="#141B34" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.75 2.60419C8.75 3.29455 9.30967 4.16669 10 4.16669C10.6903 4.16669 11.25 3.29455 11.25 2.60419C11.25 1.91383 10.6903 1.66669 10 1.66669C9.30967 1.66669 8.75 1.91383 8.75 2.60419Z" stroke="#141B34" stroke-width="1.5"/>
<path d="M12.5 15.8333C12.5 17.2141 11.3807 18.3333 10 18.3333C8.61925 18.3333 7.5 17.2141 7.5 15.8333" stroke="#141B34" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              <p className='text-[18px]'>Notification</p>
              </Link>


              <Link href={"/privacy"} className='flex items-center gap-[6px]'>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.99818 1.66669C7.4917 1.66669 5.86649 3.34918 3.94443 3.96244C3.16292 4.2118 2.77215 4.33647 2.61401 4.51223C2.45587 4.68799 2.40956 4.94481 2.31694 5.45846C1.32587 10.955 3.49209 16.0367 8.65826 18.0146C9.21334 18.2271 9.49084 18.3334 10.0009 18.3334C10.5109 18.3334 10.7885 18.2271 11.3435 18.0146C16.5093 16.0366 18.6735 10.955 17.6822 5.45846C17.5895 4.94472 17.5432 4.68785 17.385 4.5121C17.2268 4.33634 16.8361 4.21173 16.0546 3.96251C14.1318 3.34931 12.5048 1.66669 9.99818 1.66669Z" stroke="#141B34" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.61392 8.64911C7.71396 8.64911 7.26396 9.29911 7.16396 9.69911C7.06396 10.0991 7.06396 11.5491 7.12396 12.1491C7.32396 12.8991 7.82396 13.2091 8.31396 13.3091C8.76392 13.3491 10.6639 13.3341 11.2139 13.3341C12.0139 13.3491 12.6139 13.0491 12.8639 12.1491C12.9139 11.8491 12.9639 10.1991 12.8389 9.69911C12.5739 8.89911 11.9139 8.64911 11.4139 8.64911H8.61392Z" stroke="#141B34" stroke-width="1.5" stroke-linecap="round"/>
<path d="M8.54199 8.29876C8.54199 8.24876 8.54883 7.96091 8.54999 7.59876C8.55108 7.26786 8.52199 6.94876 8.67999 6.65676C9.27199 5.47876 10.972 5.59876 11.392 6.79876C11.4647 6.99633 11.4692 7.30953 11.467 7.59876C11.4642 7.96834 11.472 8.29876 11.472 8.29876" stroke="#141B34" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <p className='text-[18px]'>Privacy</p>
              </Link>


              <Link href={"/subscription"} className='flex items-center gap-[6px]'>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.3337 10C18.3337 14.6024 14.6027 18.3334 10.0003 18.3334C5.39795 18.3334 1.66699 14.6024 1.66699 10C1.66699 5.39765 5.39795 1.66669 10.0003 1.66669C14.6027 1.66669 18.3337 5.39765 18.3337 10Z" stroke="#141B34" stroke-width="1.5"/>
<path d="M12.2588 8.38585C12.1762 7.7503 11.4465 6.72345 10.1343 6.72343C8.60966 6.7234 7.96812 7.56782 7.83795 7.99003C7.63486 8.55477 7.67548 9.71585 9.46257 9.84244C11.6965 10.0008 12.5914 10.2644 12.4776 11.6316C12.3637 12.9987 11.1184 13.2941 10.1343 13.2624C9.15016 13.2308 7.54002 12.7787 7.47754 11.5627M9.97816 5.83331V6.72645M9.97816 13.2542V14.1666" stroke="#141B34" stroke-width="1.5" stroke-linecap="round"/>
                </svg>

                <p className='text-[18px]'>Subscription</p>
              </Link>
          </div>

        </span>
        }
        <button className='w-[25px]' onClick={handleClick}>
           <svg width="25" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/   svg">
            <rect width="25" height="4" rx="1" fill="#232323"/>
            <rect y="9" width="25" height="4" rx="1" fill="#232323"/>
            <rect y="18" width="25" height="4" rx="1" fill="#232323"/>
          </svg>

          </button> 
       
        
      </section>

      <section id="mobile-nav" className={`absolute
      w-screen  mt-4 lg:hidden
      ${!hamBurgerClicked ? "hidden" : ""}
      top-[44px]
      flex flex-col  items-center justify-between bg-red-500
      `
      
      }>


        <div className="flex flex-col items-center min-h-[548px] min-w-[375px]
        justify-center gap-4
        bg-red-300">
          <NavIcon iconName="Home" path="/"/>
          <NavIcon iconName="Create" path="create"/>
          <NavIcon iconName="Library" path="/library"/>
          <NavIcon iconName="Explore" path="/explore"/>

        </div>

        <div className="flex justify-between items-center max-w-[154px] mt-40">
          <p>FB</p>
          <p>twitter</p>
          <p>instagram</p>
        </div>
      </section>
  </>
)
}
