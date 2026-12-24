
import React from 'react'
import { useContext } from 'react'
import { dataToggle } from '../contexts/ToggleContext'

function Card() {
  const{darkMode, toggleMode} = useContext(dataToggle)
  console.log(darkMode)
  return (
    <>
    <main className={` h-screen w-full ${darkMode?"bg-black": "bg-yellow-500"} `}>
  <button onClick={toggleMode} className={`p-4 ${darkMode? "bg-gray-900 text-white": "bg-red-600 text-amber-400"} `}>Color Change</button>
    </main>
    </>
  )
}

export default Card