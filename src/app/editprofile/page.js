'use client'
import EditHeader from '@/components/EditHeader'
import {Select, SelectItem} from "@nextui-org/select";
import { uploadData } from 'aws-amplify/storage'
import { getCurrentUser } from 'aws-amplify/auth';
import React, { useState } from 'react'
import { FileUploader } from 'react-drag-drop-files';
import { generateClient } from 'aws-amplify/api';
import { updateUsers } from '@/graphql/mutations';
import { useRouter } from 'next/navigation';

export default function Page() {
  const fileTypes = ["JPG", "PNG", "GIF"];
  const [file, setFile] = useState(null);
  const client = generateClient()
  const router = useRouter()
  const handleChange = (uploadedFile) => {
      setFile(URL.createObjectURL(uploadedFile));
  }
  const myArray = new Uint32Array(20);
  const res = crypto.getRandomValues(myArray)

   const [selected, setSelected] = useState("");
    const [image, setImage] = useState(null);
    const [fullName, setFullName] = useState(null);
    const [userName, setUserName] = useState(null);
    const [lod, setLod] = useState(false);
    const [country, setCountry] = useState(null);
    const [birthday, setBirthday] = useState(null);
    const [bio, setBio] = useState(null);
    const [gender, setGender] = useState(null);
    const [race, setRace] = useState(null);
    const [interests, setInterests] = useState([]);
    const [visible, setVisible] = useState(null);
    const [progress, setProgress] = useState(0);
     const [success, setSuccess] = useState(null);
    const handleChangeFullName = (event) => {
 
      setFullName(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeUserName = (event) => {
 
      setUserName(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeBirthday = (event) => {
 
      setBirthday(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeBio = (event) => {
 
      setBio(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeGender = (event) => {
 
      setGender(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeRace = (event) => {
 
      setRace(event.target.value)
     
      ; // Set the value of email
     };
 const animals = [
    {key: "Male", label: "Male"},
    {key: "Female", label: "Female"},
    {key: "Other", label: "Other"},
  ]
  const animal = [
    {key: "african", label: "african"},
    {key: "White", label: "White"},
    {key: "Other", label: "Other"},
  ]
  const handlePost = async () => {
      setVisible(true)
      const id= (await getCurrentUser()).userId
      const file2 = res[(Math.floor(Math.random() * res.length))]
      const filePath = `public/${file2}`;
        try {
          const result = uploadData({
            path: filePath,
            data: file,
            options: {
              onProgress: ({ transferredBytes, totalBytes }) => {
                if (totalBytes) {
                  const percent = Math.round((transferredBytes / totalBytes) * 100);
                  setProgress(`${percent}%`)
                  //setProgressMap((prev) => ({
                   // ...prev,
                    //[file.name]: `${percent}%`,
                 // }));
                }
              },
              
            },
          }).result
          console.log("rrrrrrrrrr",result)
        
         
          setSuccess(`uploaded successfully`);
        } catch (err) {
          setError(`Error uploading ${files}:`, err);
          onOpen()
        }
      
      
      //setFile3(newpaths); // all uploaded paths
      setUploading(false);
      try {
        await client.graphql({
          query: updateUsers,
          variables: {
              input: {
          "id": id,
          "description": description,
          "condition": condition,
          "images": file2,
          "price": price,
          "discount": discount,
          "delivery": delivery,
          "fee": fee,
          "collection": collection,
          "address": place,
          "usersID": id,
          "collectionfee": collectionFee,
      "type": type,
      "sizes": selected,
      "tag": clothing,
      "gender": gender
        }
          }
      }).then(res=>{
        setSuccess(`uploaded successfully`);
        router.back()
      });
    } catch (error) {
      setError(error.message)
      onOpen()
    }
    };
  return (
    <div>
      <EditHeader/>
      <div className='max-sm:hidden sm:hidden  md:hidden lg:flex items-center justify-center mb-6'>
        <div style={{ width: '80%'}}>
            <div className='flex items-center justify-center'>
            <img src='/images/2.jpg' className='rounded-full sm:w-10 sm:h-10 lg:w-20 lg:h-20  '/>
            </div>
            <div className='flex items-center justify-center' style={{}}>
            <div>
            <div  style={{}} className='flex items-center justify-center mt-2'>
      <FileUploader
                handleChange={handleChange} 
                name="file" 
                types={fileTypes} 
                />
                
      </div>
            <input onChange={handleChangeFullName} value={fullName} className=' my-3' style={{borderRadius:8,width:600,height:40,padding:8,backgroundColor:'#f5f5f5'}} type='text' placeholder='Enter name'/>
            <br/>
            <input onChange={handleChangeUserName} value={userName} className=' mb-3' style={{borderRadius:8,width:600,height:40,padding:8,backgroundColor:'#f5f5f5'}} type='text' placeholder='Enter username'/>
            <br/>
            <input onChange={handleChangeBio} value={bio} className=' mb-3' style={{borderRadius:8,width:600,height:40,padding:8,backgroundColor:'#f5f5f5'}} type='text' placeholder='Enter username'/>
            <br/>
            <input onChange={handleChangeBirthday} value={birthday} className=' mb-3' style={{borderRadius:8,width:600,height:40,padding:8,backgroundColor:'#f5f5f5'}} type='text' placeholder='Enter username'/>
            <br/>
            
    <div  className="w-full">
            <Select
        label="Gender"
        placeholder="Select gender"
        style={{width:600}}
        onChange={handleChangeGender}
      >
        {animals.map((animal) => (
          <SelectItem key={animal.key}>
            {animal.label}
          </SelectItem>
        ))}
      </Select>

    </div>
    <br/>
    <div  className="w-full">
            <Select
        label="Ethnicity"
        placeholder="Select your ethnicity"
        style={{width:600}}
        onChange={handleChangeRace}
      >
        {animal.map((animal) => (
          <SelectItem key={animal.key}>
            {animal.label}
          </SelectItem>
        ))}
      </Select>

    </div>
    <br/>
   <div className='flex items-center justify-center mt-2'>
    <button style={{color:'red',fontWeight:'bold'}}>Post changes</button>
   </div>
     

</div>
</div>
        </div>
      </div>

      {//tle4
      }
      <div className='max-sm:hidden sm:hidden max-md:flex md:flex lg:hidden items-center justify-center mb-6'>
       
      </div>

      {//mobile
      }

      <div className='max-sm:flex sm:flex md:hidden lg:hidden  items-center justify-center mb-6'>
      
      </div>
    </div>
  )
}
