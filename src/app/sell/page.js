'use client'
import PostHeader from '@/components/PostHeader'
import { Rating } from '@mui/material';
import { Select, SelectItem } from '@nextui-org/select';
import React, { useState } from 'react'
import { FileUploader } from 'react-drag-drop-files'

export default function Page() {
    const fileTypes = ["JPG", "PNG", "GIF"];
    const [file, setFile] = useState(null);
    const handleChange = (uploadedFile) => {
        setFile(URL.createObjectURL(uploadedFile));
    }
    const animals = [
        {key: "new", label: "New"},
        {key: "second hand", label: "Second hand"},
      ]
  return (
    <div className='flex min-h-screen flex-col py-2 px-2'>
    <PostHeader/>
  
    <div className="flex flex-col items-center justify-center">
 <div className="grid grid-cols-1 md:grid-cols-2 md:max-w-3xl xl:grid-cols-3 xl:max-w-6xl max-auto">
  <section style={{backgroundColor:'white'}} className="col-span-2">
  <div  style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,borderRadius:8}}>
  <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
  <text></text>
 
  <div style={{}}>
  <p style={{wordBreak:'break-word',fontWeight:'bold'}}>Enter product price:</p>
  <input type='text' placeholder='Type title of your story' style={{width:'100%',borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} />
  <p style={{wordBreak:'break-word',fontWeight:'bold'}}>Enter product description:</p>
    <textarea style={{width:'100%',height:200,borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} placeholder='type story...' />
    <Select
        label="Condition"
        placeholder="Choose the condition of your product"
        style={{width:600}}
      >
        {animals.map((animal) => (
          <SelectItem key={animal.key}>
            {animal.label}
          </SelectItem>
        ))}
      </Select>
    <p  style={{wordBreak:'break-word',fontWeight:'bold'}}>upload single image of your product: </p>
  </div>


    <div className=' mt-2'>
    <FileUploader
              handleChange={handleChange} 
              name="file" 
              types={fileTypes} 
              />
              
    </div>
    </div>
  </div>
  </section>
  <section className="">
<h1 className=' font-bold' style={{textAlign:'center'}}>Preview</h1>
<div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
  <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
  <text></text>
  <div className='flex items-center justify-between mt-3'>
      <div className='flex items-center'>
      <div style={{}}>
     <img src={'/images/2.jpg'} style={{borderRadius:50,width:40,height:40}}/>
      </div>
      
  <p style={{fontWeight:'bold',marginLeft:10}}> username</p>
      </div>
      <div>
          <p style={{fontWeight:'bold',fontSize:18}}>...</p>
      </div>
  </div>
  <div style={{}}>

  {file && (
              <div >
                  <img 
                      src={file} 
                      alt="Uploaded Preview" 
                      style={{ Width: "100%", height: 200,borderRadius:8 }} />
              </div>
          )}
    <img src={'/images/3.jpg'} style={{width:'100%',height:200,borderRadius:8}}/>
  </div>

  <div className='flex items-center justify-between mt-3 mb-3'>
       <p className=' font-extrabold ml-1'> R500|Fur coat|New</p>
       <button style={{color:'red'}}>Buy item</button>
       
      </div>
      <div className='flex items-center'>
      <Rating name="half-rating-read" defaultValue={5} precision={0.5} readOnly />
      <p className=' font-semibold mx-3'> View 267 ratings</p>
      </div>

    </div>
  </div>
  </section>
 </div>
 </div>
    
  </div>
  )
}
