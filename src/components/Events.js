'use client'
import React, { useEffect, useState } from 'react'
import Event from './Event'
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/api';
import { getCurrentUser } from 'aws-amplify/auth';
import { listOrders } from '@/graphql/queries';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
Amplify.configure(config);
export default function Events() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [orders,setOrders] = useState(null)
    const [lod,setLod] = useState(null)
    const [error,setError] = useState(null)
         const client = generateClient()
              const getOrders = async ()=>{
                setLod(true)
                const id= (await getCurrentUser()).userId
                try {
                   await client.graphql({
                  query: listOrders,
                  variables: { usersID: id }
                }).then(res=>{
                  setOrders(res.data.listOrders.items)
                  setLod(false)
                })
                } catch (error) {
                    const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
                  onOpen()
                 setLod(false)
                }
               
              }
    
        useEffect(()=>{
            getOrders()
        },[])
    return (
    <div className='flex items-center justify-center flex-wrap'>
    {
      lod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(orders===null ? (<div className='flex items-center'>
     
        
    <p style={{fontWeight:'bold',opacity:0.8}}>You have no orders. </p>
        </div>):( orders.length>0?(orders.map((post,index)=>(
    <Event key={index} order={post} />
    ))):(<div className='flex items-center'>
     
        
    <p style={{fontWeight:'bold',opacity:0.8}}>You have no orders</p>
        </div>)))
    }
     <> 
                         <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                           <ModalContent>
                             {(onClose) => (
                               <>
                                 <ModalHeader className="flex flex-col gap-1">Error</ModalHeader>
                                 <ModalBody>
                                   <div>
                      
                     <p style={{wordBreak:'break-word',}}>{error}</p>
                    
                                   </div>
                                 </ModalBody>
                                 <ModalFooter>
                                   <Button color="danger" variant="light" onPress={onClose}>
                                     Close
                                   </Button>
                                 </ModalFooter>
                               </>
                             )}
                           </ModalContent>
                         </Modal>
                       </>
    </div>
    )
}
