
import React, { useState } from 'react'
import useContext from './userContext'

function UserContextProvider({children}) {
    const [user, setUser] = useState(null)
  return (
    <useContext.Provider value={{user, setUser}} >
    {children}
    </useContext.Provider>
  )
}

export default UserContextProvider