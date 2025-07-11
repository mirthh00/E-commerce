'use client'
import { getUsers, listProducts } from '@/graphql/queries';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure } from '@nextui-org/react';
import { generateClient } from 'aws-amplify/api';
import React, { useEffect, useState } from 'react'
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { updateUsers } from '@/graphql/mutations';
import Myproduct from './Myproduct';
import { getUrl } from 'aws-amplify/storage';
import Image from 'next/image';
Amplify.configure(config);
export default function Product({post,me}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [textToCopy, setTextToCopy] = useState("htpps://myweb.com/userprofile?u=rreeewrffgggfhg"); 
    // State to manage copied effect
   const [isCopied, setIsCopied] = useState(false);
   // State to manage notification visibility
    // State for the new input field
  const[note,setNote] = useState('')
  const[visible,setVisible] = useState(null)
   const handleChangeNote = (event) => {
 
   setNote(event.target.value)
  
   ; // Set the value of email
  };
   const handleCopy = async () => {
     try {
     // Copy text to clipboard
       await navigator.clipboard.writeText(textToCopy); 
       setIsCopied(true); // Show "Copied!" effect
    
        // Remove "Copied!" text after 2 seconds
       setTimeout(() => setIsCopied(false), 2000);
     
     } catch (err) {
       console.error("Failed to copy text:", err);
     }
   };
  const [user,setUser] = useState(null)

  const [lod,setLod] = useState(null)
  const [lod2,setLod2] = useState(null)
   const [lod3,setLod3] = useState(null)
  const [error,setError] = useState(null)
  const [share,setShare] = useState(null)
  const [file,setFile] = useState(null)
  const client = generateClient()
       const [showLod,setShowLod] = useState(false) 
      const [posts,setPosts] = useState([])
      // List all items
  const allProducts = async () =>{ 
      setShowLod(true)
      try {
          await client.graphql({
              query: listProducts,
              variables: { 
                filter: {
      vibeID: { eq: post.id }
    }
                 }
          }).then(res=>{setPosts(res.data.listProducts.items)
              setShowLod(false)
          })
      } catch (error) {
        alert(JSON.stringify(error, null, 2))
          setError(JSON.stringify(error, null, 2)||error.message)
          onOpen()
          setShowLod(false)
      }
  
  }
  const getUserData = async ()=>{
    setLod2(true)
    try {
       await client.graphql({
     query: getUsers,
     variables: { id: post.usersID }
   }).then(res=>{
     setUser(res.data.getUsers)
     setLod2(false)
   })
    } catch (error) {
      alert(JSON.stringify(error, null, 2))
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
      setError(errorMsg)
      onOpen()
      setLod2(false)
    }
   
 }
 const handleLike = async () => {
  setLod(true)
  const likes = []
  if (me.interests.includes(post.id)) {
  const index = me.interests.indexOf(post.id)
  me.interests.splice(index,1)
  
    await client.graphql({
      query: updateUsers,
      variables: {
          input: {
            "id": me.id,
      "interests": me.interests,
    }
      }
  }).then(res=>setLod(false))
  }
  else{
    likes.push(me.id)
    const newLikes = me.interests.concat(likes)
  
   await client.graphql({
      query: updateUsers,
      variables: {
          input: {
            "id": me.id,
      "interests": newLikes,
    }
      }
  }).then(async (res) =>{
   setLod(false)
    })
  }

}
// List all items

  const getUrlResult = async ()=>{
       await getUrl({
          path: "public/"+post.images[0]+".webp",
          options: {
            validateObjectExistence: true,  // Check if object exists before creating a URL
            expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
            useAccelerateEndpoint: false // Whether to use accelerate endpoint
          },
        }).then(res=>{ 
          
              setFile(res.url.toString())    
        });
      }

      useEffect(()=>{
    getUrlResult()
},[])

useEffect(()=>{
    allProducts()
},[])
  return (
     <div style={{marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#eeeeee',borderRadius:8}}>
    <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12}}>
  
  
<div className="flex flex-col md:flex-row gap-6 justify-center items-start relative">
  {/* Left - Main Featured Image */}
  <div className="flex-1 max-w-sm">
    <p className="text-xl font-bold mb-1 opacity-75">It's giving</p>
    <p className="text-xl font-extrabold mb-2">{post.name} vibes</p>
    {
      file === null ? (<div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(<div className="relative w-full h-[300px] sm:w-[250px] sm:h-[330px]">
  <Image
    src={file}
    alt="Main look"
    fill
    placeholder="empty"
    priority={false} // set to true if above-the-fold
    className="object-fill rounded-none shadow-none sm:rounded-xl sm:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
  />
</div>)
    }
    


    {/* Toggle View Button */}
    <button
      onClick={() => setVisible(!visible)}
      className="mt-4 w-full px-4 py-2 bg-black text-white rounded-lg shadow-md hover:opacity-80 transition duration-300"
    >
      {visible ? "Hide" : "View more"}
    </button>
  </div>

  {/* Right - Animated Reveal */}
  {visible && (
    <div
      className="transition-all duration-500 bg-[#f5f5f5] p-4 rounded-lg flex flex-col gap-3 w-full md:w-[380px]"
    >
      <div>
        <p className="font-bold opacity-90">Limited to {post.limit} pieces only</p>
        {
          post.status==="disapproved" ? (<p className="font-bold opacity-75">'cause you don't wear what everyone wears.</p>):(<p className="font-bold opacity-75">'cause you deserve to stand out.</p>)
        }
        
      </div>

      {showLod ? (
        <div className="my-2 flex items-center justify-center">
          <img
            src="/images/loader.gif"
            alt="Loading..."
            className="w-24 h-10 sm:w-32 sm:h-12 lg:w-56 lg:h-28 object-contain"
          />
        </div>
      ) : (
        posts.length > 0 && (
          <div>
            {posts.map((post, index) => (
              <Myproduct key={index} post={post} me={me} />
            ))}
          </div>
        )
      )}
    </div>
  )}
</div>


       </div>
      <>
                     
                     <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                       <ModalContent>
                         {(onClose) => 
                          
                            share === true ? (<>
                             <ModalHeader className="flex flex-col gap-1">Share the link below in all platforms</ModalHeader>
                             <ModalBody>
                               <div>
              
                  <div className=' flex items-center justify-between'>
                 <p style={{wordBreak:'break-word',background:'lightgray',width:'80%',textAlign:'center',borderRadius:6,marginTop:8,}}>{textToCopy}</p>
                 <button onClick={()=>{handleCopy()}} className=' hover:opacity-80' style={{fontWeight:'bolder',color:'cornflowerblue'}}>{isCopied ? "Copied!" : "Copy link"}</button>
                 </div>
                               </div>
                             </ModalBody>
                             <ModalFooter>
                               <Button color="danger" variant="light" onPress={onClose}>
                                 Close
                               </Button>
                             </ModalFooter>
                           </>):(error===null?(null):( <>
                                              <ModalHeader style={{color:'black'}} className="flex flex-col gap-1">Error</ModalHeader>
                                              <ModalBody>
                                                <div>
                                   
                                  <p style={{wordBreak:'break-word',color:'black'}}>|||{error}</p>
                                 
                                                </div>
                                              </ModalBody>
                                              <ModalFooter>
                                                <Button color="danger" variant="light" onPress={onClose}>
                                                  Close
                                                </Button>
                                              </ModalFooter>
                                            </>))
                          
                           
                         }
                       </ModalContent>
                     </Modal>
                   </>
    </div>
  )
}
