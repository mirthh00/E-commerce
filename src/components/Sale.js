'use client'
import React, { useState } from 'react'

export default function Sale({sale}) {
   const [selected, setSelected] = useState('No');

  const isActive = (option) =>
    selected === option
      ? 'bg-black text-white'
      : 'bg-transparent text-black';
  return (
    <div>
          <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8,width:400}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    <p className='' style={{fontSize:14,marginTop:12}}>Click on the shipped product to change its status</p>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12,}}>
    
      <div style={{width:60,display:'flex'}}>
      <img src={'/images/4.jpg'} style={{width:50,height:50,borderRadius:8}}/>
      <img style={{marginRight:20,position:'absolute',background:'white',borderRadius:50}} src='/images/donegreen.png' className=' sm: w-4 sm: h-4 lg:w-6 lg:h-6 '/>
      </div>
  
    </div>
<div style={{marginTop:12,marginBottom:12}}>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Buyer address:</p>
<p className='' style={{fontSize:14,marginLeft:8}}> {sale.collection}</p>
</div>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Buyer phone number:</p>
<p className='' style={{fontSize:14,marginLeft:8}}> {sale.pin}</p>
</div>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Delivery timeslot:</p>
<p className='' style={{fontSize:14,marginLeft:8}}> {sale.shippingfrom}</p>
</div>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Delivery date:</p>
<p className='' style={{fontSize:14,marginLeft:8}}>{sale.estimatedelivery}</p>
</div>
<p className='' style={{}}>Note: Below are controls for you to update the deails of the sale</p>
<div >
<p className='font-bold' style={{fontSize:16}}>Is this item out for delivery?</p>
 <div className="flex gap-2 my-3">
        {['Yes', 'No'].map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className={`px-4 py-1 border border-black rounded-lg transition-all duration-200 ${isActive(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
</div>
<div >
<p className='font-bold' style={{fontSize:16}}>Is the item shipped?</p>
 <div className="flex gap-2 my-3">
        {['Yes', 'No'].map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className={`px-4 py-1 border border-black rounded-lg transition-all duration-200 ${isActive(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
</div>
<div >
<p className='font-bold' style={{fontSize:16}}>Can the item be delivered early?</p>
 <div className="flex gap-2 my-3">
        {['Yes', 'No'].map((option) => (
          <button
            key={option}
            onClick={() => setSelected(option)}
            className={`px-4 py-1 border border-black rounded-lg transition-all duration-200 ${isActive(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
</div>
</div>

      <div className=' p-3' style={{backgroundColor:'lightgray',borderRadius:8,marginBottom:12}}>
      <div className='flex items-center justify-evenly'>
      <p className='font-bold px-3 py-3' style={{fontSize:14}}>Want to cancel your sale?</p>
      <button className=' font-bold' style={{color:'red'}}>Cancel</button>
      </div>
      </div>
      </div>
    </div>
    </div>
  )
}