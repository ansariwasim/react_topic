
import React from 'react'
import { useContext } from 'react'
import { themeDataContext } from '../context/ThemeContext'

function NavBar() {

  const data = useContext(themeDataContext)
  console.log(data)


  return (
    <main className='flex  justify-between px-4 py-6 bg-green-600 '>
    <div>
        <h1 className='font-bold text-2xl '>JENI@</h1>
    </div>
        <div>
             <ul className='flex gap-7 text-xl font-semibold'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Service</li>
                <li>{data}</li>
             </ul>
        </div>
    </main>
    
  )
}

export default NavBar