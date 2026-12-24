
import React, { useState } from 'react'
import { createContext } from 'react'

export const dataToggle = createContext()

function ToggleContext({children}) {
    const [darkMode, setDarkMode] = useState(false)

    const toggleMode = ()=>{
        setDarkMode((pre)=>!pre)
    }
  return (
    
    <dataToggle.Provider value={{darkMode,toggleMode}}>
       {children}
    </dataToggle.Provider>
  )
}

export default ToggleContext