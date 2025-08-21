'use client'
import { Card, CardBody } from '@nextui-org/react'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { resetPassword } from 'aws-amplify/auth'
Amplify.configure(config);
export default function Page() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const router = useRouter()
      const [email,setEmail] = useState('') 
          const [showLod,setShowLod] = useState(false) 
          const [error,setError] = useState(false)
          const handleChangeEmail = (event) => {
 
            setEmail(event.target.value)
           
            ; // Set the value of email
           };
    const handleResetPassword = async ()=>{
      setShowLod(true)
      try {
        await resetPassword({username:email }).then(output=>{
          // console.log(output)
           handleResetPasswordNextSteps(output,email)

         })
      } catch (error) {
        setShowLod(false)
          const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
        onOpen()
      }
    }
    function handleResetPasswordNextSteps(output,email) {
      const { nextStep } = output;
      switch (nextStep.resetPasswordStep) {
        case 'CONFIRM_RESET_PASSWORD_WITH_CODE':
          const codeDeliveryDetails = nextStep.codeDeliveryDetails;
         
             router.push("/resetpassword?e="+email)
          // Collect the confirmation code from the user and pass to confirmResetPassword.
          setShowLod(false)
          break;
        case 'DONE':
          //console.log('Successfully reset password.');
          break;
      }
    }
  return (
    <div style={{backgroundColor:'white',color:'black'}}  className='items-center justify-around flex'>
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
<p>Enter the email address we must send details on how to reset your password to</p>
<input onChange={handleChangeEmail} value={email} className=' ' type='text' placeholder='Enter email' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />



<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
<button className=' hover:opacity-50' onClick={()=>handleResetPassword()}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Send email</p></button>

</div>

 <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Remember password?</p></button>
    <a href={'/login'}>   <button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder'}}>Login</p></button></a>
 
    </div>
    <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Having trouble?</p></button>
    <a href={'/report?i=forgot'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Report</p></button></a>
 
    </div>
  </div>
  </div>
  </CardBody>
</Card>
</div>
  )
}
