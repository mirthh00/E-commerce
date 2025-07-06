'use client'
import PostHeader from '@/components/PostHeader'
import { Select, SelectItem } from '@nextui-org/select'
import React, { useState } from 'react'
import { Card, CardBody } from '@nextui-org/react'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import { FileUploader } from 'react-drag-drop-files'
import { generateClient } from "aws-amplify/api";
import { createProduct, createVibe } from '@/graphql/mutations'
import { uploadData } from 'aws-amplify/storage'
import { getCurrentUser } from 'aws-amplify/auth'
import { useRouter } from 'next/navigation'
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import ImageCarousel from '@/components/ImageCarousel'
import { motion, AnimatePresence } from 'framer-motion';
import UploadStatusCard from '@/components/UploadStatusCard'
Amplify.configure(config);
const stepVariants = {
  initial: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 100 : -100,
  }),
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4 },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -100 : 100,
    transition: { duration: 0.3 },
  }),
};
export default function Page() {
  const client = generateClient()
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const router = useRouter()
  const fileTypes = ['PNG'];
  const [progressMap, setProgressMap] = useState({});
  const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState([]);
    const [file3, setFile3] = useState([]);
    const [error, setError] = useState('');
    const [name, setName] = useState('');
    const [vibename, setVibeName] = useState('');
    const [description, setDescription] = useState('');
    const [condition, setCondition] = useState('');
    const [price, setPrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [discountOffer, setDiscountOffer] = useState("No");
    const [delivery, setDelivery] = useState('');
    const [fastDelivery, setFastDelivery] = useState('');
    const [fee, setFee] = useState('');
    const [collection, setCollection] = useState('');
    const [collectionFee, setCollectionFee] = useState('');
    const [place, setPlace] = useState('');
    const [type, setType] = useState('');
    const [gender, setGender] = useState('');
    const [limit, setLimit] = useState('');
    const [clothing, setClothing] = useState('');
    const [success, setSuccess] = useState(null);
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(null);
    
const [messages, setMessages] = useState([]);
const [tagsInput, setTagsInput] = useState('');
const [tags, setTags] = useState([]);
// Utility to push messages
const pushMessage = (text, type = 'success') => {
  setMessages((prev) => [...prev, { text, type }]);
};
    const date = new Date()
    const [note, setNote] = useState('');
const handleChangeNote = (e) => setNote(e.target.value);

    const [pieces, setPieces] = useState([
  { name: '', type: '', gender: '', image: null, success: '',price:'',description:'',sizes: [],clothingtype:'' }
]);

const handlePieceChange = (index, field, value) => {
  const updated = [...pieces];
  updated[index][field] = value;
  setPieces(updated);
};

const handlePieceImageUpload = (index, file) => {
  const updated = [...pieces];
  updated[index].image = file;
  updated[index].success = "Uploaded!";
  setPieces(updated);
};

const addPiece = () => {
  setPieces([...pieces, { name: '', type: '', gender: '', image: null, success: '' ,price:'',description:'',sizes: [],clothingtype:''}]);
};

    const handleChangeCollectionFee = (event) => {
 
      setCollectionFee(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeName = (event) => {
 
      setName(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeVibeName = (event) => {
 
      setVibeName(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeLimit = (event) => {
 
      setLimit(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeGender = (event) => {
 
      setGender(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeDescription = (event) => {
 
      setDescription(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeCondition = (event) => {
 
      setCondition(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangePrice = (event) => {
 
      setPrice(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeDiscount = (event) => {
 
      setDiscount(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeDiscountOffer = (event) => {
      
      setDiscountOffer(event.target.value)
    
      ; // Set the value of email
     };
     const handleChangeDelivery = (event) => {
 
      setDelivery(event.target.value)
     
      ; // Set the value of email
      /**Soft feel sweater made of cotton and polyester, with the highest percentage being cotton. It shrinks less and it is easy to care for making it durable. You can wear it to casual dates, city walks, indoors, etc. It can match nicely with other clothing items in your closet. */
     };
     const handleChangeFastDelivery = (event) => {
 
      setFastDelivery(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeFee = (event) => {
 
      setFee(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeCollection = (event) => {
 
      setCollection(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangePlace = (event) => {
 
      setPlace(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeClothing = (event) => {
 
      setClothing(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeType = (event) => {
 
      setType(event.target.value)
     
      ; // Set the value of email
     };
  const myArray = new Uint32Array(20);
  const res = crypto.getRandomValues(myArray)
  
    const handleChange = (uploadedFile) => {
     
        setFile(Array.from(uploadedFile));
    }
    const animals = [
      {key: "New", label: "New"},
      {key: "Second hand", label: "Second hand"},
    ]
    const answers = [
      {key: "Yes", label: "Yes"},
      {key: "No", label: "No"},
    ]
    const answer = [
      {key: "Tops", label: "Tops"},
      {key: "Bottoms", label: "Bottoms"},
      {key: "Other", label: "Other"},
    ]
    const answe = [
      {key: "Clothing", label: "Clothing"},
      {key: "Tech", label: "Tech"},
      {key: "Other", label: "Other"},
    ]
    const answ = [
      {key: "Men", label: "Men"},
      {key: "Women", label: "Women"},
      {key: "Boys", label: "Boys"},
      {key: "Girls", label: "Girls"},
      {key: "Other", label: "Other"},
    ]
    const sizes = ['XS', 'S', 'M', 'L', 'XL']
    const sizess = ['28', '32', '36', '40', '46']
    const [selected, setSelected] = useState([])

 
 const toggleSizeCheckbox = (index, value) => {
  const updated = [...pieces];
  const currentSizes = updated[index].sizes;
  updated[index].sizes = currentSizes.includes(value)
    ? currentSizes.filter(v => v !== value)
    : [...currentSizes, value];
  setPieces(updated);
};
const handlePost = async () => {
  alert("yesssssssssss")
  next()
  setMessages([]);
  setUploading(true);
  setError(false);

  const userId = (await getCurrentUser()).userId;
  const uploadedPaths = [];

  // 1. Upload all files
  for (let i = 0; i < file.length; i++) {
    const fileName = res[Math.floor(Math.random() * res.length)];
    const localFileURL = file[i];
    const storagePath = `public/${fileName}.png`;

    try {
      const result = await uploadData({
        path: storagePath,
        data: localFileURL,
        options: {
            contentType: 'image/png', // or 'image/png'
          onProgress: ({ transferredBytes, totalBytes }) => {
            if (totalBytes) {
              const percent = Math.round((transferredBytes / totalBytes) * 100);
              setProgress(`${percent}%`);
            }
          },
        },
      }).result;

      uploadedPaths.push(fileName);
      pushMessage('vibe look uploaded successfully');
    } catch (err) {
      pushMessage(`Error uploading ${fileName}: ${err}`,'error')
      setError(true);
      setUploading(false);
     // onOpen();
    }
  }

  // 2. Create the Vibe (first)
  let vibeID;
  try {
    const vibeResponse = await client.graphql({
      query: createVibe,
      variables: {
        input: {
          "name":vibename,
          "gender":gender,
          "limit": limit,
          "type":type,
          "status": 'disapproved',
          "images":uploadedPaths,
          "tags":tags,
          "usersID": userId, // or whatever status logic you use
        },
      },
    });

    vibeID = vibeResponse.data.createVibe.id;
    pushMessage('vibe successfully');
  } catch (err) {
    const errorMsg = err.errors?.[0]?.message || JSON.stringify(err);
    pushMessage(`Error creating vibe: ${errorMsg}`,'error');
    setError(true);
    setUploading(false);
   // onOpen();
    return;
  }

  // 3. Create the Product(s) linked to the Vibe
/**"GoalDigger" branded cap made with a structured cotton twill with breathable eyelets, with a firm fit. It can be worn to any event and can match with most of the stuff you already own e.g white t-shirt and washed denims. */
  try {
    for (let i = 0; i < pieces.length; i++) {
      const uploadedPathss = [];
       const fileName = res[Math.floor(Math.random() * res.length)];
    const localFileURL = pieces[i].image;
    const storagePath = `public/${fileName}.png`;

    try {
      const result = await uploadData({
        path: storagePath,
        data: localFileURL,
        options: {
          contentType: 'image/png', // or 'image/png'
          onProgress: ({ transferredBytes, totalBytes }) => {
            if (totalBytes) {
              const percent = Math.round((transferredBytes / totalBytes) * 100);
              setProgress(`${percent}%`);
            }
          },
        },
      }).result;

      uploadedPathss.push(fileName);
      pushMessage(`product ${i+1}uploaded successfully`);
    } catch (err) {
      pushMessage(`Error uploading ${fileName}: ${err}`,'error')
      setError(true);
      setUploading(false);
      //onOpen();
    }
      const productResult = await client.graphql({
        query: createProduct,
        variables: {
          input: {
            "name": pieces[i].name,
            "description": pieces[i].description,
            "condition": pieces[i].condition,
            "images": uploadedPathss,
            "price": pieces[i].price,
            "discount": discount || '0',
            "delivery": delivery || 'No',
            "fee": fee || '0',
            "collection": collection || 'No',
            "address": place || '',
            "collectionfee": collectionFee || '0',
            "type": pieces[i].type,
            "sizes": pieces[i].sizes || [],
            "tag": clothing,
            "gender": gender,
            "samedaydelivery": fastDelivery || 'No',
              "usersID": userId,
              "vibeID": vibeID, // link to vibe
          },
        },
      });
    }

    pushMessage('Vibe and Products uploaded successfully!');
    //router.back(); // go back or navigate to confirmation page
  } catch (err) {
    pushMessage(`Error creating product(s): ${err}`,'error')
    setError(true);
    setUploading(false);
    //onOpen();
  }

  setUploading(false);
};


  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for back

  const next = () => {
    setDirection(1);
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const back = () => {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  };
   
  return (
    <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
  

 
      <PostHeader/>
    


<div className="relative w-full max-w-4xl mx-auto">

   <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute w-full"
          >
             <Card className="w-full max-w-4xl mx-auto shadow-2xl rounded-2xl overflow-hidden" style={{ height: '90vh'}}>
  
  {/* Progress Bar */}
  <div className="w-full h-2 bg-gray-300">
    <div className="h-full bg-blue-600" style={{ width: '25%' }}></div>
  </div>

  <CardBody className="p-6 flex flex-col justify-between h-full">
    <div className="flex flex-col lg:flex-row gap-10 items-center justify-center flex-1">
      
      {/* Form Section */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        <h2 className="text-2xl font-extrabold text-center">Upload</h2>

        <label className="font-semibold">Name the vibe:</label>
        <textarea 
          value={vibename} 
          onChange={handleChangeVibeName} 
          placeholder="Type something..." 
          className="w-full h-14 p-3 bg-gray-100 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
 <label className="font-semibold">What guantity is this limited to?:</label>
 <input
            type='text'
            placeholder="e.g. 50"
            value={limit}
            onChange={handleChangeLimit}
            className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        <Select
          label="Product Type"
          placeholder="What type of a product is this?"
          onChange={handleChangeClothing}
          className="w-full"
        >
          {answe.map((animal) => (
            <SelectItem style={{color:'black'}} key={animal.key} onClick={() => setSelected([])}>
              {animal.label}
            </SelectItem>
          ))}
        </Select>

        <Select
          label="Gender"
          placeholder="Who is this product for?"
          onChange={handleChangeGender}
          className="w-full"
        >
          {answ.map((animal) => (
            <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
          ))}
        </Select>
<label className="font-semibold">Tags (comma-separated):</label>
<input
  type="text"
  value={tagsInput}
  onChange={(e) => {
    const input = e.target.value;
    setTagsInput(input);

    // Parse tags from input
    const parsed = input
      .split(',')
      .map(tag => tag.trim().toLowerCase())
      .filter(tag => tag.length > 0);
    setTags(parsed);
  }}
  placeholder="e.g. date night, winter, summer"
  className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
<div className="flex flex-wrap gap-2 mt-2">
  {tags.map((tag, index) => (
    <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
      {tag}
    </span>
  ))}
</div>

        <label className="font-semibold mt-2">Upload image of your product:</label>
        <div className="border-2 border-blue-500 bg-gray-100 p-3 rounded-lg">
          <FileUploader
            handleChange={handleChange}
            name="file"
            types={fileTypes}
            multiple={true}
          />
          {success && (
            <p className="text-green-600 font-bold mt-2">{success}</p>
          )}
        </div>
      </div>

      {/* Preview Section */}
      <div className="w-full lg:w-1/3 flex flex-col items-center bg-gray-200 p-6 rounded-xl shadow-lg">
        <p className="text-xl font-bold opacity-70 mb-1">It's giving</p>
        <p className="text-2xl font-extrabold mb-4">{vibename} vibes</p>
        <div style={{}}>
    {file.length > 0 ? (
      <ImageCarousel className="w-[200px] h-[200px] object-cover rounded-xl shadow-lg" files={file} />
            ):   <img src={'/images/blank.png'} style={{width:400,height:200,borderRadius:8}}/>}
   
    </div>
      </div>

    </div>

    {/* Next Button */}
    <div className="flex justify-end mt-6">
 
      <button
      onClick={()=>next()}
        className="bg-black text-white px-6 py-3 rounded-xl shadow hover:bg-gray-700 transition font-bold"
      >
        Next
      </button>
    </div>
  </CardBody>
</Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute w-full"
          >
              <Card className="w-full max-w-4xl mx-auto shadow-2xl rounded-2xl overflow-hidden" style={{ height: '90vh'}}>

  {/* Progress Bar */}
  <div className="w-full h-2 bg-gray-300">
    <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: '50%' }}></div>
  </div>

  <CardBody className="p-6 flex flex-col justify-between h-full">
    <div className="flex flex-col gap-8 flex-1 overflow-y-auto pr-2">

      <h2 className="text-2xl font-extrabold text-center">Complete the Look</h2>
      <p className="text-center text-gray-600 mb-4">Add all the pieces that make up this look. Example: hoodie, jeans, sneakers.</p>

      {pieces.map((piece, index) => (
        <div key={index} className="border p-4 rounded-xl  shadow-sm">
          <h3 className="text-lg font-bold mb-2">Piece {index + 1}</h3>

          <label className="font-semibold">Piece Name:</label>
          <input
            type="text"
            placeholder="e.g. Distressed Hoodie"
            value={piece.name}
            onChange={(e) => handlePieceChange(index, 'name', e.target.value)}
            className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
<label className="font-semibold">Piece Price:</label>
          <input
            type="number"
            placeholder="e.g. 600"
            value={piece.price}
            onChange={(e) => handlePieceChange(index, 'price', e.target.value)}
            className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           <p style={{wordBreak:'break-word',fontWeight:'bold'}}>Describe your product:</p>
      <textarea value={piece.description} onChange={(e) => handlePieceChange(index, 'description', e.target.value)} style={{width:'100%',height:150,borderRadius:8,backgroundColor:'#f5f5f5',padding:8}} placeholder='Type something...' />
      <Select
            label="Product Type"
            placeholder="Select type (e.g. Clothing)"
            onChange={(e) => handlePieceChange(index, 'type', e.target.value)}
            className="w-full mb-3"
          >
            {answe.map((type) => (
              <SelectItem style={{color:'black'}} key={type.key}>{type.label}</SelectItem>
            ))}
          </Select>
          {
            piece.type === "Clothing" ? (<Select
            label="Clothing Type"
            placeholder="Select type (e.g. Tops)"
            onChange={(e) => handlePieceChange(index, 'clothingtype', e.target.value)}
            className="w-full mb-3"
          >
            {answer.map((type) => (
              <SelectItem style={{color:'black'}} key={type.key}>{type.label}</SelectItem>
            ))}
          </Select>):(null)
          }
          
<>
  {piece.clothingtype === 'Tops' && piece.type === 'Clothing' ? (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: 12 }}>
      {sizes.map((size) => (
        <label key={size} className="checkbox-wrapper">
          <input
            type="checkbox"
            value={size}
            checked={piece.sizes.includes(size)}
            onChange={() => toggleSizeCheckbox(index, size)}
          />
          <span className="custom-checkbox" />
          {size}
        </label>
      ))}
    </div>
  ) : null}

  {/* ✅ Correct placement of styles */}
   <style jsx>{`
    .checkbox-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      position: relative;
      font-size: 14px;
      user-select: none;
    }

    .checkbox-wrapper input[type='checkbox'] {
      display: none;
    }

    .custom-checkbox {
      width: 18px;
      height: 18px;
      border: 2px solid #000;
      border-radius: 4px;
      display: inline-block;
      position: relative;
      background: white;
      transition: background 0.2s ease;
    }

    .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox {
      background-color: #000;
    }

    .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 4px;
      width: 6px;
      height: 10px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }
  `}</style>
</>

     <>
      {
        piece.clothingtype === 'Bottoms' && piece.type === "Clothing" ? (<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: 12 }}>
      {sizess.map(size => (
      <label key={size} className="checkbox-wrapper">
        <input
          type="checkbox"
          value={size}
          checked={piece.sizes.includes(size)}
          onChange={() => toggleSizeCheckbox(index, size)}
        />
        <span className="custom-checkbox" />
        {size}
      </label>
    ))}

     
    </div>):(null)
      }
       {/* Add styles inline for Next.js if not using global CSS */}
      <style jsx>{`
    .checkbox-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      position: relative;
      font-size: 14px;
      user-select: none;
    }

    .checkbox-wrapper input[type='checkbox'] {
      display: none;
    }

    .custom-checkbox {
      width: 18px;
      height: 18px;
      border: 2px solid #000;
      border-radius: 4px;
      display: inline-block;
      position: relative;
      background: white;
      transition: background 0.2s ease;
    }

    .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox {
      background-color: #000;
    }

    .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 4px;
      width: 6px;
      height: 10px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }
  `}</style>
      </> 
          <Select
            label="Gender"
            placeholder="Select gender"
            onChange={(val) => handlePieceChange(index, 'gender', val)}
            className="w-full mb-3"
          >
            {answ.map((g) => (
              <SelectItem style={{color:'black'}} key={g.key}>{g.label}</SelectItem>
            ))}
          </Select>

          <label className="font-semibold">Upload Image:</label>
          <div className="border-2 border-blue-400 bg-white p-3 rounded-md mt-1">
            <FileUploader
              handleChange={(file) => handlePieceImageUpload(index, file)}
              name="file"
              types={fileTypes}
              multiple={false}
            />
            {piece.success && <p className="text-green-600 font-bold mt-2">{piece.success}</p>}
          </div>
        </div>
      ))}

      {/* Add Piece Button */}
      <button
        onClick={addPiece}
        className="w-full mt-4 text-blue-600 font-semibold border-2 border-blue-600 rounded-xl py-2 hover:bg-blue-50 transition"
      >
        + Add Another Piece
      </button>
    </div>

    {/* Next Button */}
     <div className="flex items-center justify-between mt-6">
    <button
      onClick={()=>back()}
        className="bg-black text-white px-6 py-3 rounded-xl shadow hover:bg-gray-700 transition font-bold"
      >
        Back
      </button>
      <button
      onClick={()=>next()}
        className="bg-black text-white px-6 py-3 rounded-xl shadow hover:bg-gray-700 transition font-bold"
      >
        Next
      </button>
    </div>
  </CardBody>
</Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute w-full"
          >
            <Card className="w-full max-w-3xl mx-auto shadow-2xl rounded-2xl overflow-hidden" style={{ height: '90vh' }}>

  {/* Progress Bar (100%) */}
  <div className="w-full h-2 bg-gray-300">
    <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: '100%' }}></div>
  </div>

  <CardBody className="p-6 flex flex-col justify-between h-full">
    <div className="flex flex-col gap-6 flex-1 overflow-y-auto pr-2">

      <h2 className="text-2xl font-extrabold text-center">Final Details</h2>
      <p className="text-center text-gray-600 mb-2">Let customers know about discounts, delivery, and pickup options.</p>

      {/* Discount Section */}
      <Select
        label="Discount"
        placeholder="Do you offer discount?"
        style={{ width: '100%' }}
        onChange={handleChangeDiscountOffer}
      >
        {answers.map((animal) => (
          <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
        ))}
      </Select>

      {discountOffer === "Yes" && (
        <>
          <label className="font-semibold mt-1">Enter discount (% or description):</label>
          <textarea
            value={discount}
            onChange={handleChangeDiscount}
            className="w-full h-14 rounded-lg bg-gray-100 p-3 resize-none"
            placeholder="e.g. 10% off for first-time buyers"
          />
        </>
      )}

      {/* Delivery Section */}
      <Select
        label="Delivery"
        placeholder="Do you offer delivery?"
        style={{ width: '100%' }}
        onChange={handleChangeDelivery}
      >
        {answers.map((animal) => (
          <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
        ))}
      </Select>

      {delivery === "Yes" && (
        <>
          <Select
            label="Same Day Delivery"
            placeholder="Do you offer same day delivery?"
            style={{ width: '100%' }}
            onChange={handleChangeFastDelivery}
          >
            {answers.map((animal) => (
              <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
            ))}
          </Select>

          <label className="font-semibold mt-2">Enter your delivery fee:</label>
          <textarea
            value={fee}
            onChange={handleChangeFee}
            className="w-full h-14 rounded-lg bg-gray-100 p-3 resize-none"
            placeholder="e.g. R30"
          />
        </>
      )}

      {/* Collection Section */}
      <Select
        label="Collection"
        placeholder="Do you offer collection services?"
        style={{ width: '100%' }}
        onChange={handleChangeCollection}
      >
        {answers.map((animal) => (
          <SelectItem style={{color:'black'}} key={animal.key}>{animal.label}</SelectItem>
        ))}
      </Select>

      {collection === "Yes" && (
        <>
          <label className="font-semibold mt-1">Enter collection address:</label>
          <textarea
            value={place}
            onChange={handleChangePlace}
            className="w-full h-14 rounded-lg bg-gray-100 p-3 resize-none"
            placeholder="e.g. 123 Main Street, Soweto"
          />

          <label className="font-semibold mt-1">Enter collection fee:</label>
          <textarea
            value={collectionFee}
            onChange={handleChangeCollectionFee}
            className="w-full h-14 rounded-lg bg-gray-100 p-3 resize-none"
            placeholder="e.g. R20"
          />
        </>
      )}

      {/* Optional Notes */}
      <div>
        <label className="font-semibold mt-1">Anything else to mention? (Optional)</label>
        <textarea
          value={note}
          onChange={handleChangeNote}
          className="w-full h-20 rounded-lg bg-gray-100 p-3 resize-none"
          placeholder="e.g. Available only on weekends, sizes run small, etc."
        />
      </div>
    </div>

    {/* Upload Button */}
     <div className="flex items-center justify-between mt-6">
    <button
      onClick={()=>back()}
        className="bg-black text-white px-6 py-3 rounded-xl shadow hover:bg-gray-700 transition font-bold"
      >
        Back
      </button>
      {
        uploading ? (null):(<button
       onClick={handlePost}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition font-bold"
      >
     
        Upload
      </button>)
      }
      
      </div>
  </CardBody>
</Card>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step3"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute w-full"
          >
            <Card className="w-full max-w-3xl mx-auto shadow-2xl rounded-2xl overflow-hidden" style={{ height: '90vh' }}>

  {/* Progress Bar (100%) */}
  <div className="w-full h-2 bg-gray-300">
    <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: '100%' }}></div>
  </div>

  <CardBody className="p-6 flex flex-col justify-between h-full">
    <UploadStatusCard messages={messages}
    uploading={uploading}
    error={error} />
  </CardBody>
</Card>
          </motion.div>
        )}
      </AnimatePresence>



   





    </div>

    <>
        
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              <>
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
              </>
            )}
          </ModalContent>
        </Modal>
      </>   
    </main>
  )
}