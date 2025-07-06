'use client'
import Sales from '@/components/Sales';
import SalesHeader from '@/components/SalesHeader';
import React, { useState } from 'react'

export default function Page() {
    const fileTypes = ["JPG", "PNG", "GIF"];
    const [file, setFile] = useState(null);
    const handleChange = (uploadedFile) => {
        setFile(URL.createObjectURL(uploadedFile));
    }
  return (
    <div style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
    <SalesHeader/>
  
    <div className='flex flex-col items-center '>
    <div className="">
      <div className='flex items-center justify-center'>
        <p className=' font-bold'>Have pending sales?</p>
        <button style={{}} className=' px-3'>Track below</button>
      </div>
   <div className="">
    <section style={{backgroundColor:'white'}} className="">
<Sales/>
    </section>
    <section className="">

    </section>
   </div>
   </div>
    </div>
    
  </div>
  )
}
