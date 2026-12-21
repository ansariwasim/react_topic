
import React from 'react'
import { createContext } from 'react'

export const themeDataContext = createContext()

function ThemeContext({children}) {
  return (
    <themeDataContext.Provider value='Wasim'>
      {children}
    </themeDataContext.Provider>
  )
}

export default ThemeContext