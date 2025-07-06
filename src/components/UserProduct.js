'use client'
import { listReviews } from '@/graphql/queries';
import { Rating } from '@mui/material';
import {Button, useDisclosure, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react"
import { generateClient } from 'aws-amplify/api';
import { getUrl } from 'aws-amplify/storage';
import React, { useEffect, useState } from 'react'
export default function UserProduct({post,me}) {
  const client = generateClient()
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [file,setFile]=useState(null)

  const [star,setStar] = useState(null)
    const [rating,setRating] = useState(null)
    const [reviews,setReviews] = useState(null)
    const [twostar,setTwoStar] = useState(null)
    const [threestar,setThreeStar] = useState(null)
    const [fourstar,setFourStar] = useState(null)
    const [fivestar,setFiveStar] = useState(null)
    const [lod,setLod] = useState(null)
  const [discount,setDiscount]=useState('No')
  const [stock,setStock]=useState('No')
  const [sise,setSise]=useState('No')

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
  var count = 0
  var count2 = 0
  var count3 = 0
  var count4 = 0
  var count5 = 0
  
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
  setReviews(res.data.listReviews.items)
});}

   useEffect(()=>{
    getUrlResult()
  },[])
  useEffect(()=>{
    allRatings()
   },[])
   
  return (
     <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8,width:400}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    
    <div style={{}}>
      <img src={file} style={{width:'100%',height:200,borderRadius:8,}}/>
    </div>
    <div className='flex items-center justify-between mt-2 mb-2'>
       <p className=' font-extrabold ml-1'> R{post.price}|{post.name}|{post.condition}</p>
       
      </div>
    <div className='flex items-center justify-between  mb-2'>
       <p className=' font-extrabold ml-1'> Is this product out of stock?</p>
       {
        stock==="Yes" ? (<Button onClick={()=>setStock("No")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/on.png' className=' w-8 h-8 '/>
        </Button>):(<Button onClick={()=>setStock("Yes")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/off.png' className=' w-8 h-8 '/>
        </Button>)
       }
        
      </div>

      <div className='flex items-center justify-between  mb-2'>
       <p className=' font-extrabold ml-1'> Do you have products less than 10?</p>
       {
        sise==="Yes" ? (<Button onClick={()=>setSise("No")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/on.png' className=' w-8 h-8 '/>
        </Button>) : (<Button onClick={()=>setSise("Yes")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/off.png' className=' w-8 h-8 '/>
        </Button>)
       }
        
      </div>

      <div className='flex items-center justify-between mb-2'>
       <p className=' font-extrabold ml-1'> Do you want to offer customers a discount?</p>
       {
        discount==="Yes" ? (<Button onClick={()=>setDiscount("No")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/on.png' className=' w-8 h-8 '/>
        </Button>):(<Button onClick={()=>setDiscount("Yes")} variant='flat' style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}>
                       <img src='/images/off.png' className=' w-8 h-8 '/>
        </Button>)
       }
        
      </div>

<div className=' my-6'  style={{display:'flex',alignItems:'center',justifyContent:'center',width:"100%",height:50,background:'#0096FF', borderRadius:8}}>
 
      <button><p style={{color:'white',fontWeight:'bolder',}}>Update Changes</p></button>
</div>
  
      <div>
      <div className='flex items-center'>
      <Rating name="half-rating-read" defaultValue={parseFloat(rating)} precision={0.5} readOnly />
      
     <Dropdown>
           <DropdownTrigger>
             <Button 
               variant='flat' 
               style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}}
             >
               
               <p className=' font-semibold mx-3'> View {star+twostar+threestar+fourstar+fivestar} ratings</p>
             </Button>
           </DropdownTrigger>
           <DropdownMenu aria-label="Static Actions">
             <DropdownItem key="new" style={{}} color='default'><div className='flex items-center justify-between'>
             <Rating name="half-rating-read" defaultValue={5} precision={0.5} readOnly />
             <p>{fivestar} people rated 5 stars</p>
             </div></DropdownItem>
             <DropdownItem key="copy" color='default'><div className='flex items-center justify-between'>
             <Rating name="half-rating-read" defaultValue={4} precision={0.5} readOnly />
             <p>{fourstar} people rated 4 stars</p>
             </div></DropdownItem>
             <DropdownItem key="edit" color='default'><div className='flex items-center justify-between'>
             <Rating name="half-rating-read" defaultValue={3} precision={0.5} readOnly />
             <p>{threestar} people rated 3 stars</p>
             </div></DropdownItem>
             <DropdownItem key="delete" className="" color='default'>
             <div className='flex items-center justify-between'>
             <Rating name="half-rating-read" defaultValue={2} precision={0.5} readOnly />
             <p>{twostar} people rated 2 stars</p>
             </div>
             </DropdownItem>
             <DropdownItem key="deleted" className="" color='default'>
             <div className='flex items-center justify-between'>
             <Rating name="half-rating-read" defaultValue={1} precision={0.5} readOnly />
             <p>{star} people rated 1 star</p>
             </div>
             </DropdownItem>
           </DropdownMenu>
         </Dropdown>
    <Button variant='flat'  style={{backgroundColor:'#f5f5f5',fontWeight:'bolder'}} onPress={onOpen}><p  className=' opacity-80 hover:opacity-60'>View all reviews</p></Button>
      </div>
    
      </div>
      </div>
      
    </div>
  )
}