'use client'
import Notifications from '@/components/Notifications'
import NotificationsHeader from '@/components/NotificationsHeader'
import { Tab, Tabs } from '@nextui-org/react'
import React from 'react'

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col  ">
    <div>
      <NotificationsHeader/>
      
      
      <div className="flex w-full flex-col">
      <Tabs aria-label="Options" style={{display:'flex',alignItems:'center',justifyContent:'space-evenly'}}>
        <Tab key="photos" title="For all">
        <div className=' flex items-center justify-center'>
        <Notifications/>
      </div>
              
        </Tab>
        <Tab key="music" title="For you">
        <div className=' flex items-center justify-center'>
        <Notifications/>
      </div>
        </Tab>
     
      </Tabs>
    </div> 
    </div>
    </main>
  )
}
