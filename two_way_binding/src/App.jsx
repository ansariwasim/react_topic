import React from 'react'
import { useState } from 'react'

function App() {

  const [text, setText] = useState()

const description = (ele) => {
  ele.preventDefault()
  console.log("click submit button by " + text)
  setText('')
}

const  twoWayBinding = (ele) => {
setText(ele.target.value)
}

  return (
    
    <>
    <form onSubmit={(ele)=>{
      description(ele)
    }} className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
  <label className="block text-gray-700 font-semibold mb-2">
    Enter Your Name
  </label>

  <input
    type="text"
    placeholder="Enter your name..."
    value={text}
    onChange={(ele)=>{
      twoWayBinding(ele)
   
    }}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
  />

  <button
    type="submit"
    className="w-full mt-4 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-95 transition duration-200 cursor-pointer"
  >
    Submit
  </button>
</form>
    </>
  )
}

export default App