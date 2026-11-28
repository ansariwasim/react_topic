import React from 'react'
import Navbar from './component/Navbar'
import Card from './component/Card'
import Footer from './component/Footer'

function App() {
  return (
    <>
    <Navbar />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
   
    </div>
<Footer/>
    </>

  )
}

export default App
