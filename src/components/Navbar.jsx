import React from 'react'
import { FaHome, FaTasks, FaCheckSquare } from 'react-icons/fa'
import { BsClipboardCheck } from 'react-icons/bs'

const Navbar = () => {
  return (
    <nav>
      <div className='flex justify-between items-center bg-gradient-to-r from-violet-600 to-blue-600 text-white py-4 px-3 md:px-6 shadow-lg'>
        <div className="logo flex items-center gap-2 md:gap-3 group">
          <div className="relative bg-white/20 p-2 md:p-2.5 rounded-xl backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300 shadow-lg">
            <BsClipboardCheck className="text-2xl md:text-3xl transform group-hover:scale-110 transition-all duration-300 text-blue-100" />
            <FaCheckSquare className="text-xs md:text-sm absolute -top-1 -right-1 text-amber-300 animate-pulse shadow-md" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="hidden md:block text-[0.7rem] font-medium text-blue-200 tracking-[0.25em] uppercase">Your Daily</span>
            <span className="font-extrabold tracking-wide text-white text-base md:text-xl bg-gradient-to-r from-white to-blue-200 bg-clip-text">TASK MANAGER</span>
          </div>
        </div>
        
        <ul className="flex gap-4 md:gap-8 items-center">
          <li className='cursor-pointer hover:text-blue-200 transition-all duration-200 font-medium flex items-center gap-2'>
            <FaHome className="text-xl md:text-2xl" /> 
            <span className="text-sm md:text-base">Home</span>
          </li>
          <li className='cursor-pointer hover:text-blue-200 transition-all duration-200 font-medium flex items-center gap-2'>
            <FaTasks className="text-xl md:text-2xl" /> 
            <span className="text-sm md:text-base">Tasks</span>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
