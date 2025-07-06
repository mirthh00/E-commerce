import CommunityHeader from '@/components/CommunityHeader'
import React from 'react'

export default function Page() {
  return (
    <div style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
      <CommunityHeader/>
      <div style={{alignItems:'center',justifyContent:'center'}} className='flex '>
        <p style={{fontSize:18}} className=' font-extrabold'>Welcome to the dashboard, where you track and claim earnings.</p>
        
        
      </div>
  
<div className='flex items-center justify-center'>
<div className=' p-3' style={{backgroundColor:'#ffffff',width:'80%'}}>

<div style={{backgroundColor:'#f5f5f5'}}>


<p style={{fontSize:16}} className=' font-extrabold'>Earnings from product sales</p>
    <div className=' flex items-center'>
    <p style={{color:'green',fontSize:18}} className=' font-bold'>R50 000</p>

    </div>
    <input type='text' placeholder='Type the amount you need help with' style={{width:'100%',borderRadius:8,backgroundColor:'white',padding:8,bottom:0}} />
  <div className=' flex items-center justify-center my-6'>
  <button><p style={{color:'red',fontWeight:'bolder'}}>Claim earnings</p></button>
  </div>
</div>
   
</div>
</div>
    </div>
  )
}
