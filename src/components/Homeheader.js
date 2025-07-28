import React, { useEffect, useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure} from "@nextui-org/react"
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@nextui-org/react'
import { useRouter } from 'next/navigation';
import { signOut } from 'aws-amplify/auth';
import Image from 'next/image';
export default function Homeheader({user}) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
      const [error,setError] = useState(false) 
  const router = useRouter()
  const [showLod,setShowLod] = useState(false) 
   const handleSignOut=async () =>{
    setShowLod(true)
    try {
      await signOut().then(res=>{
      window.location.reload();
      setShowLod(false)
      });
    } catch (error) {
      setError(error);
      setShowLod(false)
      onOpen()
    }
  }
      useEffect(()=>{
      if (user===null) {
        setError("This contains content that reguires you to be a user, please sign up or sign in.")
      }
        },[])
  return (
    <>
    <div className="flex items-center justify-between px-2">
    <div>
        <div className="relative w-24 h-12 lg:w-32 lg:h-16">
  <Image
    src="/images/logoblack.png"
    alt="Logo"
    fill
    className="object-fill"
    priority
  />
</div>
    </div>

   {
  user ? (
    <Dropdown>
      <DropdownTrigger>
        <Button
          variant="flat"
          className="bg-gray-100 font-bold rounded-full px-3 py-1"
        >
          <li className="flex items-center">
            <img
              src="/images/profileblack.png"
              className="rounded-full w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
              alt="Profile"
            />
            <p className="font-bold mx-1 lg:block hidden">Profile</p>
          </li>
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Profile Actions">
                              <DropdownItem key="dashboa">
          <a href="/reviews" className="text-black">View customer reviews</a>
        </DropdownItem>
        <DropdownItem key="dashboar">
          <a href="/report?i=bugs" className="text-black">Report bugs and errors</a>
        </DropdownItem>
        <DropdownItem key="dashboard">
          <a href="/privacy" className="text-black">View privacy policy</a>
        </DropdownItem>
        <DropdownItem key="sales">
          <a href="/terms" className="text-black">View terms and conditions</a>
        </DropdownItem>
         <DropdownItem key="sales">
          <a href="/returnpolicy" className="text-black">View return policy</a>
        </DropdownItem>

        {showLod ? (
          <DropdownItem key="loading" className="text-danger" color="danger">
            <div className="flex items-center justify-center my-2">
              <img
                src="/images/loader.gif"
                className="w-24 h-12 lg:w-56 lg:h-28 object-contain"
                alt="Loading"
              />
            </div>
          </DropdownItem>
        ) : (
          <DropdownItem
            onClick={handleSignOut}
            key="logout"
            className="text-danger"
            color="danger"
          >
            Log out
          </DropdownItem>
        )}
      </DropdownMenu>
    </Dropdown>
  ) : (
    <Dropdown>
      <DropdownTrigger>
        <Button
          variant="flat"
          className="bg-gray-100 font-bold rounded-full px-3 py-1"
        >
          <li className="flex items-center">
            <img
              src="/images/profileblack.png"
              className="rounded-full w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
              alt="Profile"
            />
            <p className="font-bold mx-1 lg:block hidden">Profile</p>
          </li>
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Guest Actions">
                   <DropdownItem key="dashboa">
          <a href="/reviews" className="text-black">View customer reviews</a>
        </DropdownItem>
      <DropdownItem key="dashboar">
          <a href="/report?i=bugs" className="text-black">Report bugs and errors</a>
        </DropdownItem>
       <DropdownItem key="dashboard">
          <a href="/privacy" className="text-black">View privacy policy</a>
        </DropdownItem>
        <DropdownItem key="sales">
          <a href="/terms" className="text-black">View terms and conditions</a>
        </DropdownItem>
         <DropdownItem key="sales">
          <a href="/returnpolicy" className="text-black">View return policy</a>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}

   
</div>
  <>
           
           <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
             <ModalContent>
               {(onClose) => (
                 <>
                   <ModalHeader className="flex flex-col gap-1 text-black">Error</ModalHeader>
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
         </>
  )
}
