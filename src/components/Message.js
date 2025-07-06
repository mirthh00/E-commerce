import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Message({id,username,userimage,img,caption}) {
  return (
    <a href={'/chat'} className=' hover:opacity-80'>
    <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    <text></text>
    <div className='flex items-center justify-between mt-3'>
        <div className='flex items-center'>
        <div style={{}}>
       <img src={userimage} style={{borderRadius:50,width:40,height:40}}/>
        </div>
      <div>
      <p style={{fontWeight:'bold',marginLeft:10}}> {username}</p>
      <p style={{marginLeft:10}}>this is s smple</p>
      </div>  
     

        </div>
        <div>
            <p style={{fontWeight:'bold',fontSize:18}}>23:00</p>
        </div>
    </div>


   
      </div>
      </div>
    </a>

  )
}
