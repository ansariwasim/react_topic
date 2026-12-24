
import React, { useContext } from 'react'
import userContext from '../context/userContext'


function Profile() {

    const{user} = useContext(userContext)

  if(!user) return <div className='text-center p-4 bg-gray-900'> Please Login </div>

  return <div className='text-center p-4 bg-gray-900'>Email : {user.email}</div>
}

export default Profile