'use client'
import ProfileProduct from '@/components/ProfileProduct'
import UserHeader from '@/components/UserHeader'
import React, { useEffect, useState } from 'react'
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/api'
import { getUsers, listProducts } from '@/graphql/queries'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
import { useQueryParam } from '@/components/useQueryParam';
Amplify.configure(config);
export default function Page() {
 
  const username = useQueryParam('e')
  const client = generateClient()
  const [user,setUser] = useState(null)
  const [posts,setPosts] = useState([])
   const {isOpen, onOpen, onOpenChange} = useDisclosure();
     const [showLod,setShowLod] = useState(false) 
     const [error, setError] = useState(false)
   
     const [file, setFile] = useState(null)
                          const getUserData = async ()=>{
                            try {
                              await client.graphql({
                               query: getUsers,
                               variables: { id: username }
                             }).then(async(res)=>{
                               setUser(res.data.getUsers)  
                                        
                             })
                            } catch (error) {
                                 const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
                                     onOpen()
                                     setShowLod(false)
                            }
                              
                           }
                               const allProducts = async () => {
                                  setShowLod(true)
                                   try {
                                    
                                     await client.graphql({
                                       query: listProducts,
                                       variables: { userID: username }
                                     }).then(res=>{
                                       
                                       setPosts(res.data.listProducts.items)
                                    setShowLod(false)
                                       });
                                   } catch (error) {
                                     //alert(error)
                                       const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
                                     onOpen()
                                     setShowLod(false)
                                   }
                                  
                                  // Get a specific item
                                  }
                           useEffect(()=>{
                            getUserData()
                            allProducts()
                           },[])


  return (
    <main style={{backgroundColor:'white',color:'black'}} className="flex min-h-screen flex-col py-2">
    {
      username && (<div>
    {
      user===null ? (null):(<>
        <UserHeader user={user}/>
   
      </>)
    }
    
       <div className="flex items-center justify-center">
    <div className=" w-full">
     <section style={{backgroundColor:'white'}} className="">
       <div className='flex items-center justify-center flex-wrap'>
     
 
     {posts.map((post,index)=>(
 <ProfileProduct key={index} post={post} picture={file} user={user}/>
     ))}
      
 
       </div>
       </section>
     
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
  </div>)
    }
    
  </main>
  )
}
