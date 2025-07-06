import React from 'react'

export default function Suggestion({id,username,userimage,img,caption}) {

  return (
    <div className='flex items-center mt-6 ml-14'>
    <img src={userimage} className='rounded-full w-14 h-14 border'/>
    <div className=' ml-2 mr-2'>
      <h2 className=' font-bold'>{username}</h2>
      <h3>Welcome to vc</h3>
    </div>
    <button>View</button>
  </div>
  )
}
