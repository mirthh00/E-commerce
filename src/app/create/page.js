// pages/sell.js
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PostHeader from "@/components/PostHeader";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure,Button} from "@nextui-org/react"
import config from '../../amplifyconfiguration';  
import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/api'
import { useRouter } from "next/navigation";
import { createSeller } from "@/graphql/mutations";
import { getCurrentUser } from "aws-amplify/auth";
import { listSellers } from "@/graphql/queries";
Amplify.configure(config);
export default function SellPage() {
  const [step, setStep] = useState(1);
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [brand,setBrand] = useState('')
      const [user,setUser] = useState(null)
        const [lod,setLod] = useState(null)
          const [lod2,setLod2] = useState(false)
        const [products,setProducts] = useState('')
        const [reason,setReason] = useState('')
        const [done,setDone] = useState(null)
        const [error,setError] = useState(null)
        const client = generateClient()
              const router = useRouter()
              // Get a specific item
const oneSeller  = async ()=>{ 
  setLod2(true)
const id= (await getCurrentUser()).userId
  try {
    await client.graphql({
    query: listSellers,
    variables: {  filter: {
      usersID: { eq: id }
    } }
}).then(res=>{
  setUser(res.data.listSellers.items[0])
  setLod2(false)
})
  } catch (error) {
     setLod2(false);
    const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
    setError(errorMsg);
    onOpen();
  }
  ;}

 const handleChangeBrand = (event) => {
 
      setBrand(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeProducts = (event) => {
 
      setProducts(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeReason = (event) => {
 
      setReason(event.target.value)
     
      ; // Set the value of email
     };

  const newSeller = async()=> { 
    setLod(true)
    try {
      const id= (await getCurrentUser()).userId
       await client.graphql({
    query: createSeller,
    variables: {
        input: {
		"brand": brand,
		"products": products,
		"reason": reason,
		"usersID": id,
		"status": "Not approved"
	}
    }
}).then(res=>{
  setDone(true)
  onOpen()
  setLod(false)
});
    } catch (error) {
       const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
            onOpen()
          setLod(false)
    }
    
   }


  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);
 
useEffect(()=>{
  oneSeller()
},[])
  return (
    <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
      <PostHeader/>

      {
        lod2 ? ( <div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(user ? (<div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-8">Become a Seller on Bagit.co.za</h1>

        <div className="mb-4 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ease-in-out ${step === 1 ? "w-1/2 bg-blue-500" : "w-full bg-green-600"}`}
          ></div>
        </div>

        
              <h2 className="text-xl font-semibold"> Your application to be a seller is still under review. We will email you when done.</h2>
              
         
 
      </div>):(<div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-8">Become a Seller on Bagit.co.za</h1>

        <div className="mb-4 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ease-in-out ${step === 1 ? "w-1/2 bg-blue-500" : "w-full bg-green-600"}`}
          ></div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
              className="bg-white shadow-lg rounded-2xl p-6 space-y-4"
            >
              <h2 className="text-xl font-semibold">Bagit allows you to sell your products without stress</h2>
              <p>
                Whether you're an established fashion brand, a student entrepreneur, or just starting out, Bagit.co.za gives you a hassle-free platform to get your products in front of the right audience. No need to worry about setting up a website, handling payment systems, or figuring out logistics — we help streamline that for you.
              </p>
              <p>
                You focus on creating — we’ll help with the selling. Our marketplace makes it easy for customers to discover your items by occasion, vibe, and color, meaning your products are surfaced to people who are actually looking for your style.
              </p>
              <p>
                Apply below and tell us about yourself. We're excited to help you grow and reach your people.
              </p>
              <button onClick={handleNext} className="bg-black text-white py-2 px-4 rounded hover:bg-gray-800">Next</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white shadow-lg rounded-2xl p-6 space-y-4"
            >
              
              <input name="brandName" placeholder="Brand Name (if any)" value={brand} onChange={handleChangeBrand} className="w-full p-2 border rounded" />
              <input name="productTypes" placeholder="What do you want to sell? (e.g. T-shirts, Accessories)" value={products} onChange={handleChangeProducts} className="w-full p-2 border rounded" />
              <textarea name="description" rows="4" placeholder="Tell us more about your brand or products..." value={reason} onChange={handleChangeReason} className="w-full p-2 border rounded" />
              <div className="flex justify-between">
                <button onClick={handleBack} className="text-sm text-gray-500">Back</button>
                {
                  lod ? ( <div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(<button onClick={newSeller} className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">Submit</button>)
                }
                
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>))
      }

      
       <>
                  
                  <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                    <ModalContent>
                      {(onClose) => (
                        
                          error===null ? (   <>
                          <ModalHeader className="flex flex-col gap-1">Success</ModalHeader>
                          <ModalBody>
                            <div style={{ padding: 32 }}>
      <p>Thank you for applying! Your application is being processed.</p>
      <button className="mt-4 w-full px-4 py-2 bg-black text-white rounded-lg shadow-md hover:opacity-80 transition duration-300" onClick={() => router.back()}>Go Back</button>
    </div>
                          </ModalBody>
                          <ModalFooter>
                            <Button color="danger" variant="light" onPress={() => router.back()}>
                              Close
                            </Button>
                          </ModalFooter>
                        </>):(   <>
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
                        </>)
                        
                     
                      )}
                    </ModalContent>
                  </Modal>
                </>
    </main>
  );
}
