import React from 'react'
import ToggleContext from './contexts/ToggleContext'
import Card from './components/Card'

function App() {
  return (
    <ToggleContext>
     <Card/>
    </ToggleContext>
  )
}

export default App
