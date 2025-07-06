
import Events from '@/components/Events'
import EventsHeader from '@/components/EventsHeader'


import React from 'react'

export default function Page() {
  return (
    <div style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2'>
      <EventsHeader/>
    <div className='flex flex-col items-center '>
    <div className="">
      <div className='flex items-center justify-center mt-3'>
        <p className=' font-bold'>Have an upcoming order?</p>
        <button style={{}} className=' px-3'>Track below</button>
      </div>
   <div className="">
    <section style={{backgroundColor:'white'}} className="">
<Events/>
    </section>
    <section className="">

    </section>
   </div>
   </div>
    </div>

    </div>
  )
}
