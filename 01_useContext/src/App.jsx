import React from 'react'
import Card from './components/Card'
import { ThemeProvider } from './contexts/themeConext'


function App() {
  return (
  <>
  <ThemeProvider>
<Card />

  </ThemeProvider>

  
  </>
  )
}

export default App