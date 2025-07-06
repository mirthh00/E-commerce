"use client"
import BuyHeader from '@/components/BuyHeader'
import Item from '@/components/Item'
import React, { useEffect, useState } from 'react'
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { useQueryParam } from '@/components/useQueryParam';


Amplify.configure(config);
export default function Page() {

 const postid = useQueryParam("i")
 
  return (
    <div style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
     <BuyHeader/>
     {postid && (
        <div className="flex items-center justify-center mt-3">
          <Item postid={postid} />
        </div>
      )}
    </div>
  )
}
