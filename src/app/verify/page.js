'use client'
import { Card, CardBody } from '@nextui-org/react'
import { confirmSignUp, resendSignUpCode } from 'aws-amplify/auth'
import { useRouter} from 'next/navigation'
import React, { useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { useQueryParam } from '@/components/useQueryParam'
Amplify.configure(config);



export default function Page() {
 
 const username = useQueryParam('e');
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
   const [code,setCode] = useState('') 
   const [error,setError] = useState(false)
   const router = useRouter()
    const [showLod,setShowLod] = useState(false) 
  const handleResendCode = async ()=>{
    try {
      await resendSignUpCode({username:username}).then(res=>{
        //alert(res)
      })
    } catch (error) {
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
          onOpen()
    }
  }
   const handleChangeCode = (event) => {
   
    setCode(event.target.value)
    ; // Set the value of email
   };
   const handleSignUpConfirmation = async ()=> {

    setShowLod(true)
    try {
       await confirmSignUp({
        username:username,
        confirmationCode:code,
      }).then(res=>{
          setShowLod(false)
          router.push('/login')
    })
      }
     catch (error) {
      setShowLod(false)
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
      onOpen()
 
      
    }
  }
  return (
    <div style={{backgroundColor:'white',color:'black'}}  className='items-center justify-around flex'>
    {
      username && ( <Card className=' max-sm:w-full max-lg:w-1/2' style={{height:'99vh',}}>
  <CardBody>
  <div style={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
  <div> 
     <div className="my-12 flex items-center justify-center">
  <img
    src="/images/logoblack.png"
    alt="Logo"
    className="w-40 h-10 sm: w-52 sm: h-12 lg: w-96 lg: h-36 object-contain"
  />
</div>
 {
      showLod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(null)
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
<input onChange={handleChangeCode} value={code} className=' my-3 ' type='text' placeholder='Enter code' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />

<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>

<button className=' hover:opacity-50' onClick={()=>handleSignUpConfirmation()}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Verify</p></button>

</div>
<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>


<button className=' hover:opacity-50' onClick={()=>handleResendCode()}><p style={{color:'#0096FF',fontWeight:'bolder',opacity:0.8}}>Resend</p></button>
</div>
 <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Having trouble verifying?</p></button>
    <a href={'/report?i=verify'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Report</p></button></a>
 
    </div>
  </div>
  </div>
  </CardBody>
</Card>)
    }
    <Card className=' max-sm:w-full max-lg:w-1/2' style={{height:'99vh',}}>
  <CardBody>
  <div style={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
  <div> 
     <div className="my-12 flex items-center justify-center">
  <img
    src="/images/logoblack.png"
    alt="Logo"
    className="w-40 h-10 sm: w-52 sm: h-12 lg: w-96 lg: h-36 object-contain"
  />
</div>
 {
      showLod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(null)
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
<input onChange={handleChangeCode} value={code} className=' my-3 ' type='text' placeholder='Enter code' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />

<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>

<button className=' hover:opacity-50' onClick={()=>handleSignUpConfirmation()}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Verify</p></button>

</div>
<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>


<button className=' hover:opacity-50' onClick={()=>handleResendCode()}><p style={{color:'#0096FF',fontWeight:'bolder',opacity:0.8}}>Resend</p></button>
</div>
 <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Having trouble verifying?</p></button>
    <a href={'/report?i=verify'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Report</p></button></a>
 
    </div>
  </div>
  </div>
  </CardBody>
</Card>
</div>
  )
}
