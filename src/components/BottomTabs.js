'use client'
import { Button} from '@nextui-org/react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,} from "@nextui-org/react"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
Amplify.configure(config);

export default function BottomTabs({user}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [error,setError] = useState(false) 
  
  useEffect(()=>{
if (user===null) {
  setError("This contains content that requires you to be a user, please sign up or sign in.")
}
  },[])
  return (
    <div>
       
    <ul className='flex items-center justify-between px-2 my-2' >
       
     {user ? (
  <>
    {/* How Bagit Works */}
    <li className="flex items-center hover:opacity-50">
      <a href="/info">
        <img src="/images/repblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Info" />
      </a>
      <a href="/info">
        <p className="font-bold mx-1 hidden lg:block">Information</p>
        <p className="font-bold mx-1 text-sm lg:hidden">Info</p>
      </a>
    </li>

    {/* Track Orders */}
    <li className="flex items-center hover:opacity-50">
      <a href="/trackorders">
        <img src="/images/clockblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Track" />
      </a>
      <a href="/trackorders">
        <p className="font-bold mx-1 hidden lg:block">Track Orders</p>
        <p className="font-bold mx-1 text-sm lg:hidden">Track</p>
      </a>
    </li>

    {/* Sell Products */}
    <li className="flex items-center hover:opacity-50">
      <a href="/create">
        <img src="/images/moneyblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Sell" />
      </a>
      <a href="/create">
        <p className="font-bold mx-1 hidden lg:block">Sell Products</p>
        <p className="font-bold mx-1 text-sm lg:hidden">Sell</p>
      </a>
    </li>

    {/* Cart */}
    <li className="flex items-center hover:opacity-50">
      <a href="/cart">
        <img src="/images/cartblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Cart" />
      </a>
      <a href="/cart">
        <p className="font-bold mx-1 hidden lg:block">MyCart</p>
        <p className="font-bold mx-1 text-sm lg:hidden">MyCart</p>
      </a>
    </li>
  </>
) : (
  <>
    {/* Discover Sellers */}
    <li className="flex items-center hover:opacity-50">
      <a href="/info">
        <img src="/images/repblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Info" />
      </a>
      <a href="/info">
        <p className="font-bold mx-1 hidden lg:block">Information</p>
        <p className="font-bold mx-1 text-sm lg:hidden">Info</p>
      </a>
    </li>

    {/* Track Orders */}
    <li className="flex items-center hover:opacity-50 cursor-pointer" onClick={onOpen}>
      <img src="/images/clockblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Track" />
      <p className="font-bold mx-1 hidden lg:block">Track Orders</p>
      <p className="font-bold mx-1 text-sm lg:hidden">Track</p>
    </li>

    {/* Sell Products */}
    <li className="flex items-center hover:opacity-50 cursor-pointer" onClick={onOpen}>
      <img src="/images/moneyblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Sell" />
      <p className="font-bold mx-1 hidden lg:block">Sell Products</p>
      <p className="font-bold mx-1 text-sm lg:hidden">Sell</p>
    </li>

    {/* MyCart */}
    <li className="flex items-center hover:opacity-50 cursor-pointer" onClick={onOpen}>
      <img src="/images/cartblack.png" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" alt="Cart" />
      <p className="font-bold mx-1 hidden lg:block">MyCart</p>
      <p className="font-bold mx-1 text-sm lg:hidden">MyCart</p>
    </li>
  </>
)}

        
    </ul>
  <>
           
           <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
             <ModalContent>
               {(onClose) => (
                 <>
                   <ModalHeader  className="flex flex-col gap-1 text-black">Error</ModalHeader>
                   <ModalBody>
                     <div>
        
       <p className="text-black" style={{wordBreak:'break-word',}}>{error}</p>
      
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
