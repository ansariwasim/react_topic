

import React from 'react'
import { useParams } from 'react-router-dom'

function Dynamic() {

    const params = useParams()
    console.log(params.id)


  return (
   <div className='absolute  top-1/2 flex flex-col items-center justify-center  w-full '>
          <h1 className='text-2xl font-semibold text-green-700 underline'>Contact Route k baad kuch bi search karo. iyehi route dikhega kyu ki. Iye dynamic Route hai</h1>
          <h1 className='text-2xl font-semibold text-green-400' >Contact Route k baad iye likha hua hai:      <span className='underline text-red-800'>{params.id}</span></h1>

     </div>
  )
}

export default Dynamic