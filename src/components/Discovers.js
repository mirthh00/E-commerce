import React, { useEffect, useState } from 'react'
import Discover from './Discover'
import {  listUsers } from '@/graphql/queries';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
import { generateClient } from 'aws-amplify/api';
import { useRouter } from 'next/navigation';
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
Amplify.configure(config);
export default function Discovers() {
      const {isOpen, onOpen, onOpenChange} = useDisclosure();
        const client = generateClient()
        const router = useRouter()
          const [showLod,setShowLod] = useState(false) 
        const [users,setUsers] = useState([])
        const [error, setError] = useState(false)
        // List all items
    const allUsers = async () =>{ 
        setShowLod(true)
        try {
            await client.graphql({
                query: listUsers
            }).then(res=>{
              setUsers(res.data.listUsers.items)
                setShowLod(false)
            })
        } catch (error) {
            setError(error.message)
            onOpen()
            setShowLod(false)
        }
    
    }
    
    useEffect(()=>{
        allUsers()
    },[])

  return (
    <div className='flex items-center justify-center flex-wrap'>
    {
      showLod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(users.length>0 ? (users.map((post,index)=>(
<Discover key={index} user={post}/>
))):(null))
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
