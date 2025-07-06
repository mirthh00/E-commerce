'use client'
import { Rating } from '@mui/material';
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@nextui-org/react';
import React, { useEffect, useState } from 'react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure} from "@nextui-org/react"
import { getUrl } from 'aws-amplify/storage';
import { generateClient } from 'aws-amplify/api';
import { listReviews } from '@/graphql/queries';
export default function ProfileProduct({post,picture,user}) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [textToCopy, setTextToCopy] = useState("htpps://myweb.com/r=jffhfhfggffdfdfvv"); 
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
   const client = generateClient()
   const [file,setFile]=useState(null)
    const [star,setStar] = useState(null)
       const [rating,setRating] = useState(null)
       const [twostar,setTwoStar] = useState(null)
       const [threestar,setThreeStar] = useState(null)
       const [fourstar,setFourStar] = useState(null)
       const [fivestar,setFiveStar] = useState(null)
       const [lod,setLod] = useState(null)
      const [share,setShare] = useState(null)
     const [lod2,setLod2] = useState(null)
      const [lod3,setLod3] = useState(null)
     const [error,setError] = useState(null)
     const getUrlResult = async ()=>{
       await getUrl({
          path: "public/"+post.images,
          options: {
            validateObjectExistence: true,  // Check if object exists before creating a URL
            expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
            useAccelerateEndpoint: false // Whether to use accelerate endpoint
          },
        }).then(res=>{ 
              setFile(res.url.toString())    
        });
      }
   
  const allRatings = async ()=>{ 
    setLod3(true)
    var count = 0
    var count2 = 0
    var count3 = 0
    var count4 = 0
    var count5 = 0
    
    try {
      await client.graphql({
    query: listReviews,
    variables: { postid: post.id}
  }).then(res=>{
    for (let index = 0; index < res.data.listReviews.items.length; index++) {
      const element = res.data.listReviews.items[index];
      if (element.rating === 1) {
        count++
      }
      else if(element.rating===2){
        count2++
      }
      else if(element.rating===3){
        count3++
      }
      else if(element.rating===4){
        count4++
      }
      else if(element.rating===5){
        count5++
      }
      
    }
    setStar(count)
    setTwoStar(count2)
    setThreeStar(count3)
    setFourStar(count4)
    setFiveStar(count5)
    const average = res.data.listReviews.items.length > 0 ? ((count+2*count2+3*count3+4*count4+5*count5) / res.data.listReviews.items.length).toFixed(1) : 0;
    setRating(average)
    setLod3(false)
  })
    } catch (error) {
      alert(JSON.stringify(error, null, 2))
       setError(error.message)
        onOpen()
        setLod3(false)
    }
    ;}
   
      useEffect(()=>{
       getUrlResult()
     },[])
     useEffect(()=>{
       allRatings()
      },[])
  return (
     <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#eeeeee',borderRadius:8}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
  
  
<div className="flex flex-col md:flex-row gap-6 justify-center items-start relative">
      {/* Left - Main Featured Image */}
      <div className="flex-1">
        <p className="text-xl font-bold mb-1 opacity-75">It's giving</p>
        <p className="text-xl font-extrabold mb-2">Rich boy vibes</p>
        <img
          src="/images/4.jpg"
          className="w-[250px] h-[330px] object-cover rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
          alt="Main look"
        />

        {/* View More Button */}
        {visible ? (
          <button
          style={{width:'100%'}}
            onClick={() => setVisible(false)}
            className="mt-4 px-4  bg-black text-white rounded-lg shadow-md hover:bg-gray-600 transition duration-300"
          >
            Hide 
          </button>
        ):(<button
        style={{width:'100%'}}
            onClick={() => setVisible(true)}
            className="mt-4 px-4  bg-black text-white rounded-lg shadow-md hover:bg-gray-600 transition duration-300"
          >
            View more
          </button>)}
      </div>

      {/* Right - Animated Reveal */
      visible ? (   <div
        className={`transition-all duration-500 transform ${
          visible ? "translate-x-0 opacity-100 max-h-full" : "translate-x-10 opacity-0 max-h-0 overflow-hidden"
        } bg-[#f5f5f5] p-4 rounded-lg flex flex-col gap-3 w-full md:w-[380px]`}
      >
        <div className="flex items-center justify-between">
          {lod2 ? (
            <div className="my-2 flex items-center justify-center">
              <img src="/images/loader.gif" className="w-20 h-10 object-contain" />
            </div>
          ) : user ? (
            <div className="flex items-center gap-2">
              <a className="hover:opacity-50" href={`/userprofile?e=${user.id}`}>
                <img src="/images/3.jpg" className="w-[30px] h-[30px] rounded-full" />
              </a>
              <a className="hover:opacity-50" href={`/userprofile?e=${user.id}`}>
                <p className="font-bold text-base">{user.username}</p>
              </a>
              <img src="/images/blue.png" className="w-[12px] h-[12px] rounded-full" />
            </div>
          ) : null}

          <Dropdown>
            <DropdownTrigger>
              <Button
                variant="flat"
                className="hover:opacity-50"
                style={{
                  fontWeight: "bolder",
                  height: 20,
                  borderRadius: 6,
                  backgroundColor: "#f5f5f5",
                }}
              >
                <p className="font-bold text-base">...</p>
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Static Actions">
              <DropdownItem key="new" color="default">
                <div className="flex items-center justify-between">
                  <button className="hover:opacity-80 font-bold text-blue-500">Download the vibe</button>
                </div>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        <div>
          <p className="font-bold opacity-90">Limited to 50 pieces only</p>
          <p className="font-bold opacity-75">'cause you don't wear what everyone wears.</p>
        </div>

        {[1, 2].map((_, index) => (
          <div key={index} className="flex mb-1 items-start">
            <img
              src="/images/3.jpg"
              className="w-[100px] h-[125px] object-cover rounded-lg shadow-sm mr-2"
              alt="Product"
            />
            <div className="flex-1">
              <p className="text-base font-semibold ml-1">
                R{post.price} | {post.name}
              </p>
              <p className="text-sm font-medium ml-1 opacity-80 mt-2 mb-2">
                3 people are viewing this now.
              </p>
              <a href={`/buy?i=${post.id}`} className="hover:opacity-70 ml-1">
                <button className="text-blue-500 font-medium">View details</button>
              </a>

              {/* Rating */}
              {lod3 ? (
                <div className="my-2 flex justify-center items-center">
                  <img src="/images/loader.gif" className="w-20 h-10 object-contain" />
                </div>
              ) : rating === null ? null : (
                <div className="flex items-center mt-2">
                  <Rating name="half-rating-read" defaultValue={parseFloat(rating)} precision={0.5} readOnly />
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        variant="flat"
                        style={{
                          backgroundColor: "#f5f5f5",
                          fontWeight: "bolder",
                          marginLeft: "0.25rem",
                        }}
                      >
                        <p className="font-semibold mx-2">
                          View {star + twostar + threestar + fourstar + fivestar} ratings
                        </p>
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Static Actions">
                      {[5, 4, 3, 2, 1].map((val) => (
                        <DropdownItem key={val} color="default">
                          <div className="flex items-center justify-between w-full">
                            <Rating name="half-rating-read" defaultValue={val} precision={0.5} readOnly />
                            <p>
                              {
                                {
                                  5: fivestar,
                                  4: fourstar,
                                  3: threestar,
                                  2: twostar,
                                  1: star,
                                }[val]
                              }{" "}
                              people rated {val} stars
                            </p>
                          </div>
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>):(null)
   
      }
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
                                            </>))
                          
                           
                         }
                       </ModalContent>
                     </Modal>
                   </>
    </div>
  )
}