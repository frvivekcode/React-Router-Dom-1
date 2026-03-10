import React from 'react'
import {Outlet, useNavigate} from 'react-router-dom'
const Coureses = () => {
  const navigat=useNavigate()
  return (
     <div className=''>
      <div>
        <div className='flex gap-5 overflow-auto scrollbar-hide bg-[#f00]'>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
        <p className='text-white  shrink-0'>Sale is LIVE !!!</p>
      </div>
      <div className=' w-50 flex  mt-5 gap-3  flex-col'>
        <button onClick={()=>{
          navigat('/courses/dsa')
        }} className='bg-[#00b09e] px-8 py-3 rounded-sm active:scale-95'>Dsa</button>
        <button onClick={()=>{
          navigat('/courses/webdev')
        }} className='bg-[#00b09e] px-8 py-3 rounded-sm active:scale-95'>WebDev</button>
      </div>
      </div>
      <Outlet/>      
    </div>
    
  )
}

export default Coureses
