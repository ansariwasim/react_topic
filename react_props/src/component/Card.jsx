
import React from 'react'

function Card(props) {
   
  return (

  <div className="w-56 h-[255px] bg-white rounded-3xl shadow-lg p-4 flex flex-col">

    {/* <!-- Header --> */}
    <div className="flex items-center justify-between">
      <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center">
        <div className="w-7 h-7 rounded-full flex items-center justify-center">
          <span className="text-white text-xl font-bold"> <img src={props.brandlogo} alt="Logo" /></span>
        </div>
      </div>

      <button className="text-xs text-gray-500 border border-gray-200 rounded-md px-2 py-1">
        Save ♧
      </button>
    </div>

    {/* <!-- Job Details -->  */}
    <div className="mt-4">
      <div className="flex items-center gap-1">
        <p className="text-xs font-medium text-gray-800">{props.company}</p>
        <span className="text-[9px] text-gray-400">{props.datePosted}</span>
      </div>

      <h2 className="text-sm font-bold text-gray-900 mt-1">
        {props.post}
      </h2>

      <div className="flex gap-1.5 mt-2">
        <span className="bg-gray-100 text-gray-700 text-[10px] px-2 py-1 rounded-md">
        {props.tag1}
        </span>

        <span className="bg-gray-100 text-gray-700 text-[10px] px-2 py-1 rounded-md">
          {props.tag2}
        </span>
      </div>
    </div>

    {/* <!-- Footer -->  */}
    <div className="mt-auto">
      <div className="border-t border-gray-100 mb-4"></div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-gray-900">{props.pay}</h3>
          <p className="text-[9px] text-gray-400">{props.location}</p>
        </div>

        <button className="bg-black text-white text-[10px] font-medium px-3 py-2 rounded-lg hover:bg-gray-800">
          Apply now
        </button>
      </div>
    </div>

  </div>
  
  )
}

export default Card