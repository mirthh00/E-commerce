'use client'
import { listReviews } from '@/graphql/queries';
import { Rating } from '@mui/material';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@nextui-org/react';
import { generateClient } from 'aws-amplify/api';
import React, { useEffect, useState } from 'react'
import config from '../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { getUrl } from 'aws-amplify/storage';

Amplify.configure(config);
export default function Myproduct({post,me}) {
     const {isOpen, onOpen, onOpenChange} = useDisclosure();
     const [error,setError] = useState(null)
    const client = generateClient()
           const [lod3,setLod3] = useState(null)
                        const [star,setStar] = useState(null)
                        const [file,setFile] = useState(null)
              const [rating,setRating] = useState(null)
              const [twostar,setTwoStar] = useState(null)
              const [threestar,setThreeStar] = useState(null)
              const [fourstar,setFourStar] = useState(null)
              const [fivestar,setFiveStar] = useState(null)
              const [randomNumber, setRandomNumber] = useState(null)

  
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

                const getUrlResult = async ()=>{
                     await getUrl({
                        path: "public/"+post.images[0]+".webp",
                        options: {
                          validateObjectExistence: true,  // Check if object exists before creating a URL
                          expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
                          useAccelerateEndpoint: false // Whether to use accelerate endpoint
                        },
                      }).then(res=>{ 
                            setFile(res.url.toString())    
                      });
                    }
              
                    useEffect(()=>{
                  getUrlResult()
              },[])

    useEffect(()=>{
              allRatings()
             },[])
              useEffect(() => {
    // Generate random number between 2 and 20
    const generateRandom = () => {
      const rand = Math.floor(Math.random() * 19) + 2
      setRandomNumber(rand)
    }

    generateRandom() // Generate on first load
    const interval = setInterval(generateRandom, 10 * 60 * 1000) // Every 10 minutes

    return () => clearInterval(interval) // Cleanup on unmount
  }, [])
  useEffect(()=>{
  if (me===null) {
    setError("This contains content that requires you to be a user, please sign up or sign in.")
  }
    },[])

    return(
    
              
                      <div  className="flex mb-1 items-start">
                      {
                        file === null ? (<div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(<img
                          src={file}
                          className="w-[100px] h-[130px] object-fill rounded-lg shadow-sm mr-2"
                          alt="Product"
                        />)
                      }
                        
                        <div className="flex-1">
                               {
                                    post.discount==='0' ? ( <p className="text-base font-semibold ml-1">
                            R{post.price} | {post.name} | Just In
                          </p>) : (<p className="text-base font-semibold ml-1">
  <span className="line-through text-gray-500">R{post.discount}</span> |  
  R{post.price} | {post.name} | Just In
</p>)
}
                          <p className="text-base font-semibold ml-1">
                            R{post.price} | {post.name} | Just In
                          </p>
                          {
                            randomNumber === null ? (null):(   <p className="text-sm font-medium ml-1 opacity-80 mt-2 mb-2">
                            {randomNumber} people are viewing this.
                          </p>)
                          }
                       {
                        me===null ? (
                            <button onClick={onOpen} className="text-blue-500 font-medium">View details</button>
                         ):(<a href={`/buy?i=${post.id}`} className="hover:opacity-70 ml-1">
                            <button className="text-blue-500 font-medium">View details</button>
                          </a>)
                       }
                          
            
                          {/* Rating */}
                          {lod3 ? (
                            <div className="my-2 flex justify-center items-center">
                              <img src="/images/loader.gif" className="w-20 h-10 object-contain" />
                            </div>
                          ) : rating === null ? null : (
                            
                            <div className="flex items-center mt-2">
                            {
                                rating.length>0 ? (<>
                                                <Rating name="half-rating-read" defaultValue={parseFloat(rating)} precision={0.5} readOnly />
                              <Dropdown>
                                <DropdownTrigger>
                                 <Button
  variant="flat"
  style={{
    backgroundColor: "#f5f5f5",
    fontWeight: "bolder",
    marginLeft: "0.25rem",
    width: "fit-content", // key line
    paddingLeft: "0.5rem", // optional: keeps a little horizontal padding
    paddingRight: "0.5rem", // optional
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
                                </>):(  <p className="text-sm font-medium ml-1 opacity-80">
                            Buy to be the first to rate.
                          </p>)
                            }
                  
                            </div>
                          )}
                        </div>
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
                      </div>
                 
    )
}
