import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Product from './pages/Product'
import Men from './pages/Men'
import Women from './pages/Women'
import {Routes, Route } from 'react-router-dom'
import Dynamic from './pages/Dynamic'

function App() {
  return (
  <>
  <Navbar/>
<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/about' element={<About />} />
  <Route path='/contact' element={<Contact/>} />
   <Route path='/contact/:id' element={<Dynamic/>}/>


  <Route path='/product' element={<Product/>} >
  
  <Route path='men' element={<Men/>} />
  <Route path='women' element={<Women/>} />


  
  
  </Route>

  <Route path='*' element={<NotFound/>} />
</Routes>
  <Footer/>
  </>
  )
}

export default App