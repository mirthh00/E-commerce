'use client'
import { Card, CardBody } from '@nextui-org/react'
import React, { useState } from 'react'
import { generateClient } from "aws-amplify/api";
import { createUsers } from '@/graphql/mutations';
import { signUp } from 'aws-amplify/auth';
import { useRouter } from 'next/navigation';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
//import { createUsers } from './graphql/mutations';
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';

Amplify.configure(config);
export default function Page() {
  const client = generateClient()
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const router = useRouter()
  const [showPassword,setShowPassword] = useState(false) 
  const [password,setPassword] = useState('') 
  const [email,setEmail] = useState('') 
  const [spechr,setSpechr] = useState(false) 
  const [cletter,setCletter] = useState(false) 
  const [smletter,setSmletter] = useState(false) 
  const [number,setNumber] = useState(false) 
  const [min,setMin] = useState(false) 
  const [showLod,setShowLod] = useState(false) 
  const [error,setError] = useState(false)
  async function newUsers(){
    setShowLod(true)
    try {
      await signUp({
        username: email,
        password: password,
        
        options: {
         userAttributes: {
           email:email,
         },
        
       }
       }).then(async(res)=>{
        try {
          await client.graphql({
            query: createUsers,
            variables: {
                input: {
            "id":res.userId,
            "email": email,
            "phone": null,
            "address": null,
            "profile": null,
            "gender": null,
            "ethnicity": null,
            "birthday": null,
            "country": null,
            "isFirstLogin": true,
            "followers": [],
            "status": null,
            "products": [],
            "account": "Buyer",
            "username":email.split("@")[0],
            "fullname":email.split("@")[0],
            "interests":[]
          }
            }
        }).then((res)=>{
          setShowLod(false)
          router.push('/verify?e='+email)
        })
        } catch (error) {
          setShowLod(false)
           const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
          onOpen()
        }
       
       })
      
    } catch (error) {
      setShowLod(false)
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
      onOpen()
    }
    
 }
  const handleChangeEmail = (event) => {
 
   setEmail(event.target.value)
  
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  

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
<p>Sign up to get discounts, free shipping & delivery. It does not take even a minute</p>
    <input onChange={handleChangeEmail} value={email} className=' mt-3' type='email' placeholder='Enter email' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />
    <div style={{ position: 'relative', width: '100%' }}>
      <input
        onChange={handleChangePassword}
        value={password}
        className='my-3'
        type={showPassword ? 'text' : 'password'}
        placeholder='Enter password'
        style={{
          width: '100%',
          borderRadius: 8,
          backgroundColor: '#f5f5f5',
          padding: 8,
          paddingRight: 40,
        }}
      />
      <button
        type='button'
        onClick={togglePasswordVisibility}
        style={{
          position: 'absolute',
          right: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: 14,
        }}
      >
        {showPassword ? 'Hide' : 'Show'}
      </button>
    </div>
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

<button className=' hover:opacity-50' onClick={newUsers}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Sign up</p></button>
</div>
    <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Already a user?</p></button>
    <a href={'/login'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Login</p></button></a>
 
    </div>
    <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Having trouble signing up?</p></button>
    <a href={'/report?i=signup'}><button className=' hover:opacity-50'><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Report</p></button></a>
 
    </div>
    <div  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <p style={{}}>By signing up you agree to our</p>
    <a href='/privacy'><button className=' mx-2 hover:opacity-50'><p style={{color:'cornflowerblue',fontWeight:'bolder'}}> Policy </p></button></a>
    
    <p>&</p>
    <a href='/terms'><button className=' mx-2 hover:opacity-50'><p style={{color:'cornflowerblue',fontWeight:'bolder'}}> Terms </p></button></a>
    
    </div>
      </div>
      </div>
      </CardBody>
    </Card>
    </div>
  )
}
