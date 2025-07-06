import Link from 'next/link'
import React from 'react'

export default function MarketTabs() {
  return (
    <div>
       
    <ul className='flex items-center justify-between px-2' >
        <li style={{borderBottomWidth:2,borderBottomColor:'red'}}><Link className='' href="/events" >Products</Link></li>
        <li className=' hover:border-b-2'>
         
           <Link href="/market">Services</Link>
           
        </li>
        <li><a href="About.php">Food</a></li>
        <li><a href="signup.php">Sell</a></li>
    </ul>
  
    </div>
  )
}
