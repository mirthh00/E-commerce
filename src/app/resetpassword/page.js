'use client'
import { Card, CardBody } from '@nextui-org/react'
import { confirmResetPassword } from 'aws-amplify/auth'
import { useRouter} from 'next/navigation'
import React, { useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { useQueryParam } from '@/components/useQueryParam'
Amplify.configure(config);
export default function Page() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [showPassword,setShowPassword] = useState(false) 
  const [password,setPassword] = useState(null) 
  const [spechr,setSpechr] = useState(false) 
  const [cletter,setCletter] = useState(false) 
  const [smletter,setSmletter] = useState(false) 
  const [number,setNumber] = useState(false) 
  const [min,setMin] = useState(false) 
  const [showLod,setShowLod] = useState(false)
  const [error,setError] = useState(false)

  const username = useQueryParam('e')
    const [code,setCode] = useState('') 
  const router = useRouter()
  const handleChangeCode = (event) => {
   
    setCode(event.target.value)
    ; // Set the value of email
   };
   const handleChangePassword = (event) => {
  
     setPassword(event.target.value)
     setSpechr(/[!@#$%^&*(),.?":{}|<>]/.test(event.target.value))
     setCletter(/[A-Z]/.test(event.target.value))
     setSmletter(/[a-z]/.test(event.target.value))
     setNumber(/\d/.test(event.target.value))
     setMin(event.target.value.length >= 8)
     ; // Set the value of email
    };
    const handleConfirmResetPassword = async ()=>{
setShowLod(true)
try {
  await confirmResetPassword({ username:username, confirmationCode:code, newPassword:password }).then(res=>{
     router.push('/login')   
    setShowLod(false)

})} catch (error) {

  setShowLod(false)
  const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
          onOpen()
}
    }
  return (
    <div style={{backgroundColor:'white',color:'black'}}  className='items-center justify-around flex'>
    {
      username && (  <Card className=' max-sm:w-full max-lg:w-1/2' style={{height:'99vh',}}>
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
    <input onChange={handleChangeCode} value={code} className=' my-3 ' type='text' placeholder='Enter verification code' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />
<input onChange={handleChangePassword} value={password} className=' my-3 ' type='password' placeholder='Enter new password' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />
{
      password===null || password===''? (null):(
        !spechr ? (<h6 style={{color:'red',fontSize:12}}> Password must have a special character (!@#$%^&*(),.?":{}|)</h6>):(null)
      )
    }
    {
      password===null || password===''? (null):(
        !cletter ? (<h6 style={{color:'red',fontSize:12}}> Password must have a capital letter</h6>):(null)
      )
    }
    {
      password===null || password===''? (null):(
        !smletter ? (<h6 style={{color:'red',fontSize:12}}> Password must have a small letter</h6>):(null)
      )
    }
    {
      password===null || password===''? (null):(
        !number ? (<h6 style={{color:'red',fontSize:12}}> Password must have a number</h6>):(null)
      )
    }
    {
      password===null || password===''? (null):(
        !min ? (<h6 style={{color:'red',fontSize:12}}> Password must have a minimum length of 8</h6>):(null)
      )
    }
<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>

<button className=' hover:opacity-50' onClick={()=>handleConfirmResetPassword()}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Set new password</p></button>
</div>
 <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button ><p style={{}}>Having trouble?</p></button>
    <a href={'/report?i=reset'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Report</p></button></a>
 
    </div>
  </div>
  </div>
  </CardBody>
</Card>)
    }
  
</div>
  )
}
