
import React from 'react'

export default function Notification({id,username,userimage,img,caption}) {
  return (
    <div>
    <div className=' p-3 mt-3' style={{backgroundColor:'#f5f5f5',borderRadius:8}}>
<div style={{}}>
<div className='flex items-center justify-between mb-3'>
<div className='flex items-center'>
<div style={{}}>
<img src={userimage} style={{width:40,height:40,borderRadius:80}}/>
</div>

<p  style={{fontWeight:'bold',marginLeft:10,}}> {username}</p>
</div>

</div>
<div style={{}}>
<p style={{wordBreak:'break-word',}}>{caption}</p>

</div>


<div className=' mt-3 mb-3 flex-col items-center'>

<button style={{color:'#0096FF',fontWeight:'bolder',marginRight:8}}>View profile</button>
<button style={{color:'red',fontWeight:'bolder'}}>Delete</button>
</div>
</div>
</div>
</div>
  )
}
