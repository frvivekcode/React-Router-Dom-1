import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='w-[100%] bg-[#4b4b4b] mb-2 flex items-center justify-center gap-10 h-30'>
    <NavLink to='/' style={({isActive})=>({
        color:isActive?'red':'white'
    })}>Home</NavLink>
    <NavLink to='/about' style={({isActive})=>({
        color:isActive?'red':'white'
    })}>About</NavLink>
    <NavLink to='/courses' style={({isActive})=>({
        color:isActive?'red':'white'
    })}>Courses</NavLink>
    </div>
  )
}

export default Nav
