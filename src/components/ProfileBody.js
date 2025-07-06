
import React, { useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
export default function ProfileBody({user,posts,userimage}) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [textToCopy, setTextToCopy] = useState("htpps://myweb.com/profile?u=rreeewrffgggfhg"); 
    // State to manage copied effect
   const [isCopied, setIsCopied] = useState(false);
   // State to manage notification visibility
    // State for the new input field
     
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
  return (
    <div className=' flex items-center justify-between w-full mx-8'>
    <div style={{width:'50%'}}>
    <a href="/profile"><img src={userimage} className='rounded-full sm: w-7 sm: h-7 lg:w-24 lg:h-24 '/></a>
    <p>@{user.username}</p>
    <p></p>
    <button className='hover:opacity-50 opacity-80' style={{fontWeight:'bolder'}}>View about</button>
    </div>

      <div>
      <div className=' flex items-center justify-between'>
        <div>
            <p className=' font-bold'>Products</p>
            <p>{posts.length}</p>
        </div>
        <div>
            <p className=' font-bold'>Likes</p>
            <p>{user.profileLikes.length}</p>
        </div>
      </div>
      <a href={'/editprofile'} >
      <button className=' my-3 max-sm:hidden max-lg:visible w-48 text-center text-base hover:opacity-50' style={{borderWidth:2,borderColor:'#000000',borderRadius:6}}>Edit profile</button>
      <button className=' my-3 lg:hidden w-24 text-center text-base hover:opacity-50' style={{borderWidth:2,borderColor:'#000000',borderRadius:6}}>Edit </button>
      </a>
      <button onClick={()=>onOpen()} className=' my-3 max-sm:hidden max-lg:visible w-48 text-center text-base ml-2 hover:opacity-50' style={{borderWidth:2,borderColor:'#000000',borderRadius:6}}>Share profile</button>
      <button onClick={()=>onOpen()} className=' my-3 lg:hidden w-24 text-center text-base ml-2 hover:opacity-50' style={{borderWidth:2,borderColor:'#000000',borderRadius:6}}>Share </button>
      
      </div>
      <>
                     
                     <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                       <ModalContent>
                         {(onClose) => (
                           <>
                             <ModalHeader className="flex flex-col gap-1">Share the link below in all platforms to attract buyers.</ModalHeader>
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
                           </>
                         )}
                       </ModalContent>
                     </Modal>
                   </>
    </div>
  )
}
