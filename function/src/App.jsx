
import React from 'react'

function App() {

  function inputChange(jeni){
console.log(jeni)
  }


  return (
  <div className="input-container">
  <label>Username</label>
  <input onChange={(ele)=>{
 inputChange(ele.target.value)

  }
  } type="text" id="username" placeholder="Enter your username" />
</div>
  )
}

export default App
