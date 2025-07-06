import React, { useEffect, useState } from 'react'
import Sale from './Sale'
import { listSales } from '@/graphql/queries'
import { generateClient } from 'aws-amplify/api'
import { getCurrentUser } from 'aws-amplify/auth'
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
Amplify.configure(config);
export default function Sales() {
const [sales,setSales] = useState(null)
const [lod,setLod] = useState(null)
     const client = generateClient()
          const getSales = async ()=>{
            setLod(true)
            const id= (await getCurrentUser()).userId
            await client.graphql({
              query: listSales,
              variables: { usersID: id }
            }).then(res=>{
              setSales(res.data.listSales.items)
              setLod(false)
            })
          }

    useEffect(()=>{
        getSales()
    },[])
    
    return (
    <div className='flex items-center justify-center flex-wrap'>
    {
          lod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
            <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
        </div>):( sales===null?(<div className='flex items-center justify-center flex-wrap'>
             <h4>No sales available</h4>
        </div>):(
       sales.length>0?sales.map((post)=>(
    <Sale key={post.id} sale={post} />
    )):(    <div className='flex items-center justify-center flex-wrap'>
             <h4>No sales available</h4>
        </div>)
       ))
        }
      
    </div>
    )
}