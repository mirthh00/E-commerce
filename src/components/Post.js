'use client'
import { Button } from '@nextui-org/react'
import React, { useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure} from "@nextui-org/react"
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/api'
import Cart from './Cart'
Amplify.configure(config);
export default function Post({cart,setCount,setColour,setSise,sise}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
 const [user,setUser] = useState(null)
      const [lod,setLod] = useState(null)
       const [lod2,setLod2] = useState(null)
      const [error,setError] = useState(null)
      const [num,setNum] = useState(1)
      const [tot,setTot] = useState([])
      
       const [selected, setSelected] = useState([])
       
         const toggleCheckbox = (value) => {
           setSelected(prev =>
             prev.includes(value)
               ? prev.filter(v => v !== value)
               : [...prev, value]
           )
           setSise(prev =>
            prev.includes(value)
              ? prev.filter(v => v !== value)
              : [...prev, value])
         }
         const [selecteds, setSelecteds] = useState([])
       
         const toggleCheckboxs = (value) => {
           setSelecteds(prev =>
             prev.includes(value)
               ? prev.filter(v => v !== value)
               : [...prev, value]
           )
           setColour(prev =>
            prev.includes(value)
              ? prev.filter(v => v !== value)
              : [...prev, value])
         }
      const client = generateClient()
  return (
    <div className=' w-full' style={{marginTop:12,marginBottom:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
  <Cart cart={cart} setError={setError} onOpen={onOpen} setSise={setSise} sise={sise}/>
   
    <>
           
           <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
             <ModalContent>
               {(onClose) => (
                 <>
                   <ModalHeader style={{color:'black'}} className="flex flex-col gap-1">Error</ModalHeader>
                   <ModalBody>
                     <div>
        
       <p style={{wordBreak:'break-word',color:'black'}}>{error}</p>
      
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
