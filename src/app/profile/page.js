'use client'
import ProfileHeader from '@/components/ProfileHeader'
import React, { useEffect, useState } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import { generateClient } from 'aws-amplify/api'
import { getCurrentUser } from 'aws-amplify/auth'
import { getUsers, listProducts } from '@/graphql/queries'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
import config from '../../amplifyconfiguration'
import { Amplify } from 'aws-amplify'
Amplify.configure(config);
export default function Page() {
   const [posts,setPosts] = useState(null)
   const {isOpen, onOpen, onOpenChange} = useDisclosure();
     const [showLod,setShowLod] = useState(false) 
     const [error, setError] = useState(false)
     const [user, setUser] = useState(null)
     const [file, setFile] = useState(null)
      const client = generateClient()
      const oneUser = async () => {
        setShowLod(true)
         try {
          
           const id= (await getCurrentUser()).userId
           await client.graphql({
             query: getUsers,
             variables: { id: id }
           }).then(async(res)=>{
             
             setUser(res.data.getUsers)
        
             });
         } catch (error) {
         
           setError(error.message)
           onOpen()
           setShowLod(false)
         }
        
       
        }
      const allProducts = async () => {
       setShowLod(true)
        try {
          const id= (await getCurrentUser()).userId
          await client.graphql({
            query: listProducts,
            variables: { userID: id }
          }).then(res=>{
            setPosts(res.data.listProducts.items)
            setShowLod(false)
            });
        } catch (error) {
          setError(error.message)
          onOpen()
          setShowLod(false)
        }
       }
useEffect(()=>{
  oneUser()
    allProducts()
},[])
  return (
    <main className="flex min-h-screen flex-col py-2">
    <div>
    {
      user===null ? (null) : (<>
        <ProfileHeader user={user} />
      </>)
    }
   
      <div className="flex items-center justify-center">
   <div className=" w-full">
    <section style={{backgroundColor:'white'}} className="">

      </section>
    
    </div>
    </div> 
   
   </div>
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
    </main>
  )
}
