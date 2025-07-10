'use client'
import { Card, CardBody } from '@nextui-org/react'
import React, { useState } from 'react'
import { generateClient } from "aws-amplify/api";
import {useRouter} from 'next/navigation';
//import { createUsers } from './graphql/mutations';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { createReport } from '@/graphql/mutations';
import { useQueryParam } from '@/components/useQueryParam';
Amplify.configure(config);
export default function Page() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const client = generateClient()
  const reported = useQueryParam('i')
  const router = useRouter()
  const [report,setReport] = useState('') 
  const [email,setEmail] = useState('') 
 const [success, setSuccess] = useState(false)

  const [showLod,setShowLod] = useState(false) 
const [error,setError] = useState(false)


  const handleChangeEmail = (event) => {
 
   setEmail(event.target.value)
  
   ; // Set the value of email
  };
  const handleChangeReport = (event) => {
 
    setReport(event.target.value)
   
    ; // Set the value of email
   };
   const newReport = async ()=>{ 

    setShowLod(true)
   
    try {
      await client.graphql({
        query: createReport,
        variables: {
            input: {
        "report": report,
        "reporter": email,
        "reported": null,
        "issueid": reported
      }
        }
    }).then(res=>{
         setSuccess(true);  // Show success modal
    setReport('');
    setEmail('');
    setShowLod(false)
    });
    } catch (error) {
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
      onOpen()
    }
}

  return (
    <div style={{backgroundColor:'white',color:'black'}}  className='items-center justify-around flex'>
    {
      reported && (     <Card className=' max-sm:w-full max-lg:w-1/2' style={{height:'99vh',}}>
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
               {success && (
  <div className="p-4 my-2 text-green-700 bg-green-100 rounded-md text-center font-semibold">
    Report submitted successfully! Our team is busy solving it, we'll email you a response within 24 hours. Thank you.
  </div>
)}
    <p style={{}}>Hey there, no need to be frustrated report any issues you have, our developers will fix it in no time.</p>
    <b></b>
    <input onChange={handleChangeEmail} value={email} className=' ' type='email' placeholder='Enter email' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />
    <textarea onChange={handleChangeReport} value={report} className=' my-3 ' type='password' placeholder='Type your report' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8,height:100}} />
 

    <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>

<button className=' hover:opacity-50' onClick={()=>newReport()}><p style={{color:'#0096FF',fontWeight:'bolder'}}>Report</p></button>
</div>
    <div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
    <button><p style={{}}>Done reporting?</p></button>
    <button className=' hover:opacity-50' onClick={()=>router.back()}><p style={{color:'#0096FF',fontWeight:'bolder',marginLeft:6}}>Go Back</p></button>
 
    </div>
    
      </div>
      </div>
      </CardBody>
    </Card>)
    }
   
    </div>
  )
}

