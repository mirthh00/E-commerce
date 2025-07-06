
import React from 'react'

export default function Discover({user}) {
  return (
    <div>
    <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8,width:400}}>
<div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
<text></text>

<div className=' hover:opacity-80' style={{}}>
<img className='' src={user.profile} style={{width:'100%',borderRadius:8,height:300,cursor:'pointer'}}/>
</div>


<div className=' mt-3 mb-3' style={{}}>
<p className='font-bold'>{user.fullname} | Clothes</p>
<p>{user.bio}</p>
<a href={'/userprofile?e='+user.id}><button className=' hover:opacity-50' style={{color:'red'}}>View Profile</button></a>


</div>
</div>
</div>
</div>
  )
}
