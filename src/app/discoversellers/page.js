'use client'
import DiscoverHeader from '@/components/DiscoverHeader'
import Discovers from '@/components/Discovers'
import React from 'react'

export default function Page() {

  return (
    <div style={{backgroundColor:'white',color:'black'}}>
      <DiscoverHeader/>
      <div>
        <Discovers/>
      </div>

    </div>
  )
}
