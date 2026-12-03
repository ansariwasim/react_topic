
import React from 'react'
import { useState } from 'react'

function destructure() {

    const [num, setnum] = useState(0)

    const destructure =()=>{
     
     setnum(num=>num +1)
     setnum(num=>num +1)
     setnum(num =>num +1)


    }

  return (
    <div>
        <h1 className='text-2xl font-semibold'>{num}</h1>
        <button className='border boder-gray-900 p-3 text-red-600' onClick={()=>{
            destructure()
        }}>Click Here</button>
    </div>
  )
}

export default destructure