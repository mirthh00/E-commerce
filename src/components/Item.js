'use client'
import React, { useEffect, useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from "@nextui-org/react"
import { Rating } from '@mui/material';
import { generateClient } from 'aws-amplify/api';
import { getProduct, getUsers, listCarts, listReviews } from '@/graphql/queries';
import { createCart, updateCart } from '@/graphql/mutations';
import { getCurrentUser } from 'aws-amplify/auth';
import { useRouter } from 'next/navigation';
import { getUrl } from 'aws-amplify/storage';

export default function Item({postid}) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [product,setProduct] = useState(null)
    const [reviews,setReviews] = useState(null)
     const [error,setError] = useState(null)
    const [lod,setLod] = useState(null)
    const [file,setFile] = useState(null)
    const [lod2,setLod2] = useState(null)
    const [lod3,setLod3] = useState(null)
    const [expanded, setExpanded] = useState(false);
    const [expanded2, setExpanded2] = useState(false);
    const client = generateClient()
    const router = useRouter()
// Get a specific item
const oneProduct = async ()=>{ 

   setLod(true)
  try {
     await client.graphql({
  query: getProduct,
  variables: { id: postid }
}).then(async(res)=>{
  
  setProduct(res.data.getProduct)
  await getUrl({
            path: "public/"+res.data.getProduct.images[0]+".png",
            options: {
              validateObjectExistence: true,  // Check if object exists before creating a URL
              expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
              useAccelerateEndpoint: false // Whether to use accelerate endpoint
            },
          }).then(res=>{ 
                setFile(res.url.toString()) 
                setLod(false)   
          });
  
});
  } catch (error) {
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
      setError(errorMsg)
      onOpen()
      setLod(false)
  }
 }

// List all items
const allReviews = async ()=>{ 
 
  try {
     await client.graphql({
  query: listReviews,
  variables: { id: postid }
}).then(res=>{
setReviews(res.data.listReviews.items)

});
  } catch (error) {
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
      setError(errorMsg)
      onOpen()
    
  }
 }

const newCart = async ()=>{ 
  setLod3(true)
  try {
      const id= (await getCurrentUser()).userId
  
  const likes = []
  likes.push(postid)

// List all items
await client.graphql({
  query: listCarts,
  variables: { usersID: id }
}).then(async (res)=>{
  if (res.data.listCarts.items.length===0) {
    await client.graphql({
      query: createCart,
      variables: {
          input: {
      "products": likes,
      "usersID": id,
      "checkout": "No",
      "total":product.price
    }
      }
    }).then(async (res) =>{
      router.push('/cart')
     setLod3(false)
      })
  } else {
    const newLikes = res.data.listCarts.items[0].products.concat(likes)
    let price = parseInt(res.data.listCarts.items[0].total) + parseInt(product.price)
    
    await client.graphql({
      query: updateCart,
      variables: {
          input: {
            "id":res.data.listCarts.items[0].id,
      "products": newLikes,
      "total":String(price)
    }
      }
    }).then(async (res) =>{
      router.push('/cart') 
     setLod3(false)
      })
  }
});
  } catch (error) {
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
      setError(errorMsg)
      onOpen()
      setLod3(false)
  }
   
 ;}
useEffect(()=>{
  oneProduct()
},[])
useEffect(()=>{
  allReviews()
},[])
  return (
   <div className="w-full sm:w-3/5 mx-auto">
      <div className="p-4 bg-[#f5f5f5] rounded-md">
        {lod ? (
          <div className="my-2 flex justify-center items-center">
            <img src="/images/loader.gif" className="w-14 h-10 sm:w-26 sm:h-10 lg:w-56 lg:h-28 object-contain" alt="Loading..." />
          </div>
        ) : product === null ? null : (
          <div>
          {
            file===null ? (<div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(<img src={file} className="w-full h-[300px] object-fill rounded-md" alt={product.name} />)
          }
            

            <div className="flex items-baseline mt-3">
              <p className="font-bold">Price:</p>
              <p className="ml-2 break-words">R{product.price}</p>
            </div>

            <div className="flex items-baseline">
              <p className="font-bold">Description:</p>
              <p className="ml-2 break-words truncate sm:whitespace-normal">
                {expanded ? product.description : `${product.description.slice(0, 80)}...`}
              </p>
            </div>
<button
              onClick={() => setExpanded(!expanded)}
              className="mt-1 text-blue-500 font-bold hover:underline"
            >
              {expanded ? "View less" : "View more"}
            </button>
            <div className="flex items-baseline">
              <p className="font-bold">Safety:</p>
              <p className="ml-2 break-words truncate sm:whitespace-normal">
                {expanded2
                  ? `If, for any reason, you don't like your item, you can easily log a same day return or return within 7 days on your profile & get refunded with no hassle. We inspect the quality of products and check for damages before they get sent your way. You will be able to track your order delivery live. Secure checkout powered by trusted payment providers. Buyer protection covers your purchase from click to delivery. 24/7 customer support to help you with any concerns.`
                  : `If, for any reason, you don't like your item...`}
              </p>
            </div>

            <button
              onClick={() => setExpanded2(!expanded2)}
              className="mt-1 text-blue-500 font-bold hover:underline"
            >
              {expanded2 ? "View less" : "View more"}
            </button>

            <div className="flex items-center justify-between mt-4">
              <a href="/report?i=scam">
                <button className="font-bold text-red-500 hover:opacity-50">Report scam</button>
              </a>

              <Button onPress={onOpen}>
                <p className="font-bold">View all reviews</p>
              </Button>

              {lod3 ? (
                <div className="my-2 flex justify-center items-center">
                  <img src="/images/loader.gif" className="w-14 h-10 sm:w-26 sm:h-10 lg:w-56 lg:h-28 object-contain" alt="Loading..." />
                </div>
              ) : (
                <button onClick={newCart}>
                  <p className="font-extrabold text-blue-500 hover:opacity-80">Add to cart</p>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Reviews Modal */}
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              error === null ? (
                <>
                  <ModalHeader className="text-black">Reviews</ModalHeader>
                  <ModalBody>
                    {lod3 ? (
                      <div className="my-2 flex justify-center items-center">
                        <img src="/images/loader.gif" className="w-14 h-10 sm:w-26 sm:h-10 lg:w-56 lg:h-28 object-contain" alt="Loading..." />
                      </div>
                    ) : reviews.length > 0 ? (
                      reviews.map((review, index) => (
                        <Review key={index} review={review} />
                      ))
                    ) : (
                      <p className="text-center text-black">Be the first to buy this item so you can rate and review it.</p>
                    )}
                  </ModalBody>
                  <ModalFooter>
                    <Button color="danger" variant="light" onPress={onClose}>
                      Close
                    </Button>
                  </ModalFooter>
                </>
              ) : (
                <>
                  <ModalHeader className="text-black">Error</ModalHeader>
                  <ModalBody>
                    <p className="break-words text-black">{error}</p>
                  </ModalBody>
                  <ModalFooter>
                    <Button color="danger" variant="light" onPress={onClose}>
                      Close
                    </Button>
                  </ModalFooter>
                </>
              )
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  )
}

const Review = ({review})=>{
const [user,setUser] = useState(null)
const [lod2,setLod2] = useState(null)
const client = generateClient()
                  const getUserData = async ()=>{
                    setLod2(true)
                      await client.graphql({
                       query: getUsers,
                       variables: { id: review.usersID }
                     }).then(res=>{
                       setUser(res.data.getUsers)
                       setLod2(false)
                     })
                   }
                   useEffect(()=>{
                    getUserData()
                   },[])
                  return(
                  <div>
                 {
                      lod2 ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
                        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
                    </div>):( user===null? (               <div className='flex items-center'>

  <div>
  <div className=' flex items-center'>
  <p  style={{fontWeight:'bold',color:'black'}}>{user.username}</p>
  <Rating name="half-rating-read" defaultValue={review.rating} precision={0.5} readOnly />
  </div>
  <p style={{color:'black',opacity:0.8}} className=' ml-2 font-light'> 2023-04-05,23:40</p>
  </div>
 

  </div>):(
                null
                   ))
                    }
 
  <p style={{wordBreak:'break-word',color:'black'}}>{review.message}</p>
  <div className=' flex items-center justify-between mt-3'>
    <button><p className=' hover:opacity-50' style={{fontWeight:'bolder',color:'red'}}>Report review</p></button>
  </div>
                </div>
                )
}