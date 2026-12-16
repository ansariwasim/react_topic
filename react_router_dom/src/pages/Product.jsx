
import React from 'react'
import {Link, Outlet} from 'react-router-dom'

function Product() {
  return (
    <>
    <div>
      <Link className='text-xl font-semibold text-gray-900 px-4'  to='/product/men'> Men</Link>
      <Link className='text-xl font-semibold text-gray-900 ' to='/product/women'> Women</Link>

    </div>

     <Outlet/>
    </>
  
  )
}

export default Product