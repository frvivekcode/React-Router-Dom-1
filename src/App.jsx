import React from 'react'
import Nav from './Components/Nav'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Coureses from './pages/Coureses'
import Dsa from './pages/Dsa'
import WebDev from './pages/WebDev'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='bg-[#373737] h-screen'>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/courses' element={<Coureses/>}>
        <Route path='/courses/dsa' element={<Dsa/>}/>
        <Route path='/courses/webdev' element={<WebDev/>}/>
        </Route>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
