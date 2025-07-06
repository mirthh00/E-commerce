'use client'
import React from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react"
import { Rating } from '@mui/material';
export default function Ticket() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
    <div className=' w-3/5'>
    <div className=' p-3' style={{backgroundColor:'#f5f5f5',borderRadius:8}}>
<div style={{}}>
<div className='flex items-center justify-between mb-3'>
  <div className='flex items-center'>
  <div style={{}}>
 <img src={'/images/2.jpg'} style={{width:40,height:40,borderRadius:80}}/>
  </div>
  
<p  style={{fontWeight:'bold',marginLeft:10,}}> Light</p>
  </div>
  <div>
  <Dropdown>
      <DropdownTrigger>
        <Button 
          variant='flat' 
          style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}
        >
          
          <p style={{fontWeight:'bolder'}}>...</p>
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem key="new">New file</DropdownItem>
        <DropdownItem key="copy">Copy link</DropdownItem>
        <DropdownItem key="edit">Edit file</DropdownItem>
        <DropdownItem key="delete" className="text-danger" color="danger">
          Delete file
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  </div>
</div>
<div style={{}}>
<img src={'/images/555.jpeg'} style={{width:'100%',height:400,borderRadius:8}}/>
<div className=' flex items-baseline'>
<p className=' font-bold'>Ticket price:</p>
<p style={{wordBreak:'break-word',}}>R500</p>
</div>
<div className=' flex items-baseline'>
<p className=' font-bold'>Description:</p>
<p style={{wordBreak:'break-word',}}>Get ready for the ultimate night out at [Party Name] on [Date] from [Start Time] to [End Time] at [Venue Name and Address]! </p>
</div>



<div className=' flex items-baseline mb-3'>
<p className=' font-bold'>Safety:</p>
<ul>
    <li><p className=''> - If, for any reason, you don't receive your ticket, we’ll ensure you receive a full refund</p></li>
    <li><p className=''> - we’ll add an apology fee, taken directly from 20% of the seller’s profit and the fee they paid to list the event</p></li>
    <li><p className=''> - We remove all events reported as scams</p></li>
    <li><p className=''> - We follow up on every ticket bought</p></li>
</ul>
</div>
</div>


<div className=' flex items-center justify-between'>
    <button className=' font-semibold'>Report scam</button>

    <button color='red'><p className=' font-extrabold' style={{color:'red'}}>Continue to payment</p></button>
</div>
</div>
</div>
  <>
     
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Reviews</ModalHeader>
              <ModalBody>
                <div>
                <div className='flex items-center'>
  <div style={{}}>
 <img src={'/images/2.jpg'} style={{width:40,height:40,borderRadius:80}}/>
  </div>
  <div>
  <div className=' flex items-center'>
  <p  style={{fontWeight:'bold',marginLeft:8,}}>Light</p>
  <Rating name="half-rating-read" defaultValue={5} precision={0.5} readOnly />
  </div>
  <p className=' ml-2 font-light'> 2023-04-05,23:40</p>
  </div>
 

  </div>
  <p style={{wordBreak:'break-word',}}>Imagine shopping with complete peace of mind, knowing that every purchase is backed by a promise of satisfaction. When you buy from us,</p>
  <div className=' flex items-center justify-between mt-3'>
  <button className=' flex items-center mt-3 justify-center w-2/5 hover:bg-white' style={{backgroundColor:'lightgray',borderRadius:8,height:35}}>
  <p className=' font-bold'>Helpful(2k)</p>
    <img src='/images/liked.png' className=' w-5 h-5 '/>
  </button>
    <button><p style={{fontWeight:'bold',color:'red'}}>Report review</p></button>
  </div>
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
