'use client'
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from '@nextui-org/react'
import Image from 'next/image';
import React from 'react'

export default function Discussion({id,username,userimage,img,caption}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
    <div>
            <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    <text></text>
    <div className='flex items-center justify-between mt-3'>
        <div className='flex items-center'>
        <div style={{}}>
       <Image src={userimage} style={{width:40,height:40,borderRadius:80}}/>
        </div>
        
    <p  style={{fontWeight:'bold',marginLeft:10,}}> {username}</p>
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
    <p style={{wordBreak:'break-word',}}>{caption}</p>
    
    </div>


      <div className=' mt-3 mb-3'>
    
      <Button style={{backgroundColor:'#f5f5f5'}} onPress={onOpen}>
     <p style={{color:'red',fontWeight:'bolder'}}>View 233 answers</p>
    
      </Button>
      </div>
      </div>
    </div>
    <>
     
     <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
       <ModalContent>
         {(onClose) => (
           <>
             <ModalHeader className="flex flex-col gap-1">Answers</ModalHeader>
             <ModalBody>
             <div>
             <div className=' mb-3 p-3' style={{backgroundColor:'#f5f5f5',borderRadius:8}}>
                <div className='flex items-center'>
  <div style={{}}>
 <img src={'/images/2.jpg'} style={{width:40,height:40,borderRadius:80}}/>
  </div>
  <div>
  <div className=' flex items-center'>
  <p  style={{fontWeight:'bold',marginLeft:8,}}>Light</p>
  </div>
  <p className=' ml-2 font-light'> 2023-04-05,23:40</p>
  </div>
 
  </div>
  <p style={{wordBreak:'break-word',}}>Imagine shopping with complete peace of mind, knowing that every purchase is backed by a promise of satisfaction. When you buy from us,</p>
  <button className=' flex items-center mt-3 justify-center w-2/5 hover:bg-white' style={{backgroundColor:'lightgray',borderRadius:8,height:35}}>
  <p className=' font-bold'>Helpful</p>
    <img src='/images/liked.png' className=' w-6 h-6 '/>
  </button>
  </div>
  <input type='text' className=' p-2' placeholder='Share your thoughts on this discussion...' style={{backgroundColor:'#f5f5f5', width:'100%',height:40}} />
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
