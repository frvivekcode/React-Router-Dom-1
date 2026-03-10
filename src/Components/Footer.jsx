import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
    const navigate= useNavigate()
  return (
    <div className='w-[100%] bg-[#888888] flex items-center absolute bottom-0 justify-between px-5 gap-10 h-30'>
        <h1 className='text-5xl text-white'>Footer</h1>
        <button onClick={()=>{
            navigate("/courses")
        }} className='px-8 py-3 bg-[#e60000dd] rounded-sm text-white font-bold active:scale-95'>Explore Courses</button>
    </div>
  )
}

export default Footer
