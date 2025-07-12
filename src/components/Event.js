'use client'
import { Select, SelectItem } from '@nextui-org/select'
import { getProduct, listSales } from '@/graphql/queries'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from '@nextui-org/react';
import { generateClient } from 'aws-amplify/api'
import React, { useEffect, useState } from 'react'
import { getUrl } from 'aws-amplify/storage';

export default function Event({order}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
      const [lod,setLod] = useState(null)
      const [lod2,setLod2] = useState(null)
      const [sale,setSale] = useState(null)
      const [product,setProduct] = useState(null)
      const [file,setFile] = useState(null)
      const [error,setError] = useState(null)
       const [visible,setVisible] = useState(null)
    const [reason, setReason] = useState('');
      const client = generateClient()
      const answ = [
      {key: "Too small", label: "Too small"},
      {key: "Wrong item received", label: "Wrong item received"},
      {key: "Quality issue", label: "Quality issue"},
      {key: "Item arrived late", label: "Item arrived late"},
      {key: "Changed my mind", label: "Changed my mind"},
      {key: "Other", label: "Other"},
    ]
 const handleChangeReason = (event) => {
 
      setReason(event.target.value)
     
      ; // Set the value of email
     };
     // Get a specific item
const oneProduct = async ()=>{ 
  setLod2(true)
  try {
    
      await client.graphql({
    query: getProduct,
    variables: { id: order.product }
}).then(async(res)=>{
  setProduct(res.data.getProduct)
   await getUrl({
                        path: "public/"+res.data.getProduct.images[0]+".webp",
                        options: {
                          validateObjectExistence: true,  // Check if object exists before creating a URL
                          expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
                          useAccelerateEndpoint: false // Whether to use accelerate endpoint
                        },
                      }).then(res=>{ 
                            setFile(res.url.toString())    
                              setLod2(false)
                      });

});
  } catch (error) {
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
              onOpen()
              setLod2(false)
  }
}
  const getSales = async ()=>{
          setLod(true)
          try {
           await client.graphql({
            query: listSales,
            variables: {
    filter: {
      orderid: { eq: order.id }
    }
  }
          }).then(res=>{
            setSale(res.data.listSales.items[0])
            setLod(false)
          }) 
          } catch (error) {
             const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
              onOpen()
            setLod(false)
          }
          
        }
        useEffect(()=>{
            getSales()
        },[])
        useEffect(()=>{
            oneProduct()
        },[])
  return (
    <div>
    {
          lod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
            <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
        </div>):( sale===null? (     <div className='flex items-center justify-center flex-wrap'>
             <h4>This sale was cancelled</h4>
        </div>):(
               <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8,width:400}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>

    {
      file === null  ? (<div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):( <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12,}}>
    
      <div style={{width:60,display:'flex'}}>
      <img src={file} style={{width:50,height:50,borderRadius:8}}/>
      </div>
    </div>)
    }
    
   
    <div style={{marginTop:12}}>
<div style={{display:'flex',alignItems:'center'}}>
<p className='' style={{fontSize:14,}}> Give the pin below to the seller to close the sale</p>
</div>
</div>
<div style={{marginTop:8,marginBottom:12}}>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>PIN:</p>
<p className='' style={{fontSize:14,marginLeft:8, color:'green',fontWeight:'bold'}}> {order.pin}</p>
</div>

<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Order status:</p>
<p className='' style={{fontSize:14,marginLeft:8}}> {sale.shipping===null?'Not yet shipped':sale.shipping}</p>
</div>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Out for delivery:</p>
<p className='' style={{fontSize:14,marginLeft:8}}> {sale.estimatecollection===null?'Not out for delivery':sale.estimatecollection}</p>
</div>
<div style={{display:'flex',alignItems:'center'}}>
<p className='font-bold' style={{fontSize:16}}>Estimated delivery:</p>
<p className='' style={{fontSize:14,marginLeft:8}}>{sale.estimatedelivery}</p>
</div>
{
  sale.delivered === "Yes"? (<button
        style={{width:'100%'}}
            onClick={() => visible? setVisible(false):setVisible(true)}
            className="mt-4 mb-3 px-4  bg-black text-white rounded-lg shadow-md hover:opacity-80 transition duration-300"
          >
            {visible ? "Cancel return" :"Log a return"}
          </button>):(
            <div style={{display:'flex',alignItems:'flex-start'}}>
            <p className='font-bold' style={{fontSize:16}}>Note:</p>
            <p className='' style={{fontSize:14,marginLeft:8}}>The Log return button will appear here when your order is delivered so you can get your refund with ease.</p>
            </div>)
}

          {
            visible ? (  <div>
          <Select
          label="Return reason"
          placeholder="Why do you want to return item?"
          onChange={handleChangeReason}
          className="w-full"
        >
          {answ.map((animal) => (
            <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
          ))}
        </Select>
            <button
        style={{width:'100%'}}
            
            className="mt-4 px-4  bg-black text-white rounded-lg shadow-md hover:opacity-80 transition duration-300"
          >
            Submit return
          </button>
          </div>):null
          }
        

</div>
      
      </div>
    </div>
       ))
        }
         <> 
                                      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                                        <ModalContent>
                                          {(onClose) => (
                                            <>
                                              <ModalHeader className="flex flex-col gap-1 text-black">Error</ModalHeader>
                                              <ModalBody>
                                                <div>
                                   
                                  <p className='text-black' style={{wordBreak:'break-word',}}>{error}</p>
                                 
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
