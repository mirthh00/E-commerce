'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function UserHeader({user}) {
  const router = useRouter()
  return (
    <div className="flex items-center justify-between">
      <div className=' hover:opacity-50'>
    <button onClick={()=>router.back()}><img src='/images/backblack.png' className='max-sm:w-7 max-sm:h-7 lg:w-8 lg:h-8 mt-2'/></button>
        
    </div>

    <div>
    <h2 className='font-bold mr-4'>{user.fullname}</h2>
    </div>
   
</div>
  )
}
