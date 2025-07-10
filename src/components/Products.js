'use client'
import React, { useEffect, useState } from 'react'
import Product from './Product'
import { generateClient } from "aws-amplify/api";
import { listVibes } from '@/graphql/queries';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { useRouter } from 'next/navigation';
Amplify.configure(config);

export default function Products({me,tag,searchTags = []}) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const client = generateClient()
    const router = useRouter()
      const [showLod,setShowLod] = useState(false) 
    const [posts,setPosts] = useState([])
    const [error, setError] = useState(false)
    // List all items
  const allProducts = async (tag) => {
    setShowLod(true);
    try {
      await client.graphql({
        query: listVibes,
        variables: { 
          filter: {
      gender: { eq: tag }
    }
         }
      }).then(res => {
        let items = res.data.listVibes.items || [];

        // ✅ Filter locally by searchTags
        if (searchTags.length > 0) {
          items = items.filter(product =>
            searchTags.some(tag => 
              product.tags?.some(t => 
                t.toLowerCase().includes(tag.toLowerCase())
              )
            )
          );
        }

        setPosts(items);
        setShowLod(false);
      });
    } catch (error) {
      setError(JSON.stringify(error, null, 2));
      onOpen();
      setShowLod(false);
    }
  };

 useEffect(() => {
    allProducts(tag);
  }, [tag, searchTags]);
  return (
    <>
     {
      showLod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' style={{width:30 , height:30,objectFit:'contain'}}/>
    </div>):( posts.length>0? (<div className='flex items-center justify-center flex-wrap'>
         {posts.map((post)=>(
<Product key={post.id} post={post} me={me}/>
    ))}
    
          
    </div>):(
        <div style={{display:showLod?'none':'flex'}} className='flex items-center justify-center flex-wrap'>
         <h4>No products available</h4>
    </div>
   ))
    }
 
    <>
           
           <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
             <ModalContent>
               {(onClose) => (
                 <>
                   <ModalHeader style={{color:'black'}} className="flex flex-col gap-1">Error</ModalHeader>
                   <ModalBody>
                     <div>
        
       <p style={{wordBreak:'break-word',color:'black'}}>...{error}</p>
      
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
