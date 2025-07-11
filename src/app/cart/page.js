'use client'
import Post from '@/components/Post'
import UpdatesHeader from '@/components/UpdatesHeader'
import { generateClient } from 'aws-amplify/api'
import React, { useEffect, useState } from 'react'
import config from '../../amplifyconfiguration'; 
import { Amplify } from 'aws-amplify';
import { useRouter } from 'next/navigation';
import { getProduct, getUsers, listCarts } from '@/graphql/queries'
import { getCurrentUser } from 'aws-amplify/auth'
import { createOrder, createSale, deleteCart } from '@/graphql/mutations'
import { onDeleteCart, onUpdateCart } from '@/graphql/subscriptions'
import { Select, SelectItem } from '@nextui-org/select'
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@nextui-org/react';
import { useQueryParam } from '@/components/useQueryParam'
import CryptoJS from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';
Amplify.configure(config);
export default function Page() {
   const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [user,setUser] = useState(null)
  const sizeData = {
  male: {
    tops: [
      { size: 'XS', chest: '84–89 cm', waist: '66–71 cm' },
      { size: 'S', chest: '91–96 cm', waist: '74–79 cm' },
      { size: 'M', chest: '99–104 cm', waist: '81–86 cm' },
      { size: 'L', chest: '107–112 cm', waist: '89–94 cm' },
      { size: 'XL', chest: '114–122 cm', waist: '97–104 cm' },
    ],
    bottoms: [
      { size: 'XS', waist: '66–71 cm', hip: '81–86 cm' },
      { size: 'S', waist: '74–79 cm', hip: '89–94 cm' },
      { size: 'M', waist: '81–86 cm', hip: '97–102 cm' },
      { size: 'L', waist: '89–94 cm', hip: '104–109 cm' },
      { size: 'XL', waist: '97–104 cm', hip: '112–117 cm' },
    ],
    caps: [
      { size: 'S', head: '54–55 cm' },
      { size: 'M', head: '56–57 cm' },
      { size: 'L', head: '58–59 cm' },
    ],
  },
  female: {
    tops: [
      { size: 'XS', chest: '76–81 cm', waist: '58–63 cm' },
      { size: 'S', chest: '84–89 cm', waist: '66–71 cm' },
      { size: 'M', chest: '91–96 cm', waist: '74–79 cm' },
      { size: 'L', chest: '99–104 cm', waist: '81–86 cm' },
      { size: 'XL', chest: '107–112 cm', waist: '89–94 cm' },
    ],
    bottoms: [
      { size: 'XS', waist: '58–63 cm', hip: '81–86 cm' },
      { size: 'S', waist: '66–71 cm', hip: '89–94 cm' },
      { size: 'M', waist: '74–79 cm', hip: '97–102 cm' },
      { size: 'L', waist: '81–86 cm', hip: '104–109 cm' },
      { size: 'XL', waist: '89–94 cm', hip: '112–117 cm' },
    ],
    caps: [
      { size: 'S', head: '53–54 cm' },
      { size: 'M', head: '55–56 cm' },
      { size: 'L', head: '57–58 cm' },
    ],
  },
};
 const [gender, setGender] = useState('male');
  const [category, setCategory] = useState('tops');

  const selectedData = sizeData[gender][category];
      const [lod,setLod] = useState(null)
      const [lod2,setLod2] = useState(null)
      const [lod3,setLod3] = useState(null)
    const [lod8,setLod8] = useState(null)
      const [cart,setCart] = useState(null)
      const [timeslot,setTimeslot] = useState('')
      const [address,setaddress] = useState('')
      const [phone,setPhone] = useState('')
      const [error,setError] = useState(null)
      const [count,setCount] = useState(0)
      const [sise,setSise] = useState({})
      const [colour,setColour] = useState([])
      const [formattedDate, setFormattedDate] = useState('');
      const client = generateClient()
      const router = useRouter()
      const pp = useQueryParam('p');
      const secret = 'mySecretKey123'; // Keep this same on both ends

function encryptToken(token) {
  return CryptoJS.AES.encrypt(token, secret).toString();
}

function decryptToken(ciphertext) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, secret);
  return bytes.toString(CryptoJS.enc.Utf8);
}
      const answe = [
      {key: "anytime", label: "anytime"},
      {key: "8am-9am", label: "8am-9am"},
      {key: "9am-10am", label: "9am-10am"},
      {key: "10am-11am", label: "10am-11am"},
      {key: "11am-12pm", label: "11am-12pm"},
      {key: "12pm-13pm", label: "12pm-13pm"},
      {key: "13pm-14pm", label: "13pm-14pm"},
      {key: "14pm-15pm", label: "14pm-15pm"},
      {key: "15pm-16pm", label: "15pm-16pm"},
      {key: "16pm-17pm", label: "16pm-17pm"},
    ]
    const handleChangeTimeslot = (event) => {
 
      setTimeslot(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangePhone = (event) => {
 
      setPhone(event.target.value)
     
      ; // Set the value of email
     };
     const handleChangeaddress = (event) => {
 
      setaddress(event.target.value)
     
      ; // Set the value of email
     };
      const getCart = async ()=>{
        setLod(true)
        const id= (await getCurrentUser()).userId
        try {
         await client.graphql({
          query: listCarts,
          variables: { usersID: id }
        }).then(res=>{
          setCart(res.data.listCarts.items[0])
          setLod(false)
        }) 
        } catch (error) {
           const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
            onOpen()
          setLod(false)
        }
        
      }
      function generateStrongPin(length = 8) {
        const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lower = 'abcdefghijklmnopqrstuvwxyz';
        const digits = '0123456789';
        const symbols = '!@#$%^&*';
        const allChars = upper + lower + digits + symbols;
      
        // Ensure at least one of each category
        const getRand = (str) => str[Math.floor(Math.random() * str.length)];
      
        let pin = [
          getRand(upper),
          getRand(lower),
          getRand(digits),
          getRand(symbols),
        ];
      
        // Fill remaining characters randomly
        for (let i = 4; i < length; i++) {
          pin.push(getRand(allChars));
        }
      
        // Shuffle result
        return pin.sort(() => Math.random() - 0.5).join('');
      }
      const [pin, setPin] = useState(generateStrongPin());
      const startPayfastCheckout = async (price) => {
          setLod2(true);
          const cleanedPhone = phone.replace(/\s+/g, '');
          if (cleanedPhone.length !== 10 || !/^\d{10}$/.test(cleanedPhone)) {
    setError('Phone number must be exactly 10 digits.');
    onOpen();
   setLod2(false);
    return;
  }
          if (!address || !phone || !timeslot) {
    setError('Please provide address, phone number, and select a delivery timeslot.');
    onOpen();
              setLod2(false);
    return;
  }

  if (!sise || Object.keys(sise).length === 0) {
    setError('Please select sizes for all products in your cart.');
    onOpen();
      setLod2(false);
    return;
  }
 
  try {
     const id= (await getCurrentUser()).userId
            await client.graphql({
                query: getUsers,
                variables: { id: id }
              }).then(res=>{
                const name = res.data.getUsers.username
                const email = res.data.getUsers.email
                const id = uuidv4();
                const rawToken = `fofa-${id}`;
const encryptedToken = encryptToken(rawToken);
localStorage.setItem('pay_token', rawToken);
localStorage.setItem('timeslot', timeslot);
localStorage.setItem('address', address);
localStorage.setItem('phone', phone);
localStorage.setItem('sise', JSON.stringify(sise));
window.location.href = `https://pay.bagsit.co.za/pay.php?n=${name}&e=${email}&c=${price}&p=Clothing&t=${encodeURIComponent(encryptedToken)}`;

              })
 
  } catch (error) {
    const errorMsg = error.message || JSON.stringify(error);
    setError(errorMsg);
    onOpen();
    setLod2(false);
  }
};

      const newOrder = async ()=>{ 
         setLod8(true)
        onOpen()
      setLod3(true)
         const savedMap = localStorage.getItem('sise');
         const ts = localStorage.getItem('timeslot');
         const ad = localStorage.getItem('address');
         const pn = localStorage.getItem('phone');
         const s = JSON.parse(savedMap)
        const id= (await getCurrentUser()).userId

         await client.graphql({
          query: listCarts,
          variables: { usersID: id }
        }).then(async(res)=>{
          const mycartid = res.data.listCarts.items[0].id;
          for (let index = 0; index < res.data.listCarts.items[0].products.length; index++) {
          const element = res.data.listCarts.items[0].products[index];
           
          try {
            await client.graphql({
            query: getProduct,
            variables: { id: element }
          }).then(async (res)=>{
            const product=res.data.getProduct
            try {
               await client.graphql({
              query: createOrder,
              variables: {
                  input: {
              "pin": pin,
              "product": res.data.getProduct.id,
              "seller": res.data.getProduct.usersID,
              "buyer": id,
              "saleid": null,
              "usersID": id,
              "colour": colour,
              "size": s[res.data.getProduct.id],
              "count": 1
            }
              }
          }).then(async (res)=>{
            try {
              await client.graphql({
              query: createSale,
              variables: {
                  input: {
              "buyer": id,
              "seller": product.usersID,
              "product": product.id,
              "shipping": null,
              "delivery": product.delivery,
              "delivered": null,
              "collection": ad,
              "collected": product.images[0],
              "pin": pn,
              "usersID": product.usersID,
              "orderid": res.data.createOrder.id,
              "colour": colour,
              "size": s[product.id],
              "count": 1,
              "shippingfrom":ts,
              "estimatedelivery":formattedDate,
              "estimatecollection":null
            }
              }
          }).then(async (res)=>{
            await client.graphql({
                    query: deleteCart,
                    variables: { input: { id: mycartid } }
                  }).then(res=>{
localStorage.removeItem('pay_token');
localStorage.removeItem('sise');
               localStorage.removeItem('address');
               localStorage.removeItem('timeslot');
               localStorage.removeItem('phone');
           router.push("/trackorders")
                  });
            
          })
            } catch (error) {
                const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
            onOpen()
            setLod3(false)
            }
            
          })
            } catch (error) {
                const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
            onOpen()
            setLod2(false)
            }
           
          }) 
          } catch (error) {
              const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
            onOpen()
            setLod2(false)
          }
         ;}
        })
        
          
        
        ;}

let updateCartSub
async function updateCartSubscription() {
  updateCartSub = client.graphql({ query: onUpdateCart}).subscribe({
    next: ({ data }) => {//setComments((prev)=>[...prev,data.onUpdateComments])
      getCart()
    },
    error: (error) => console.warn(error)
  })
}   
let deleteCartSub
async function deleteCartSubscription() {
  deleteCartSub = client.graphql({ query: onDeleteCart}).subscribe({
    next: ({ data }) => {//setComments((prev)=>[...prev,data.onUpdateComments])
      getCart()
    },
    error: (error) => console.warn(error)
  })
} 
useEffect(()=>{
  getCart()
},[])
useEffect(()=>{
  updateCartSubscription()

  deleteCartSubscription()
      return()=>{
       
        updateCartSub.unsubscribe()
        deleteCartSub.unsubscribe()
      }
    },[])  


  useEffect(() => {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const formatted = nextWeek.toLocaleDateString('en-GB', options);

    const dayNames = [
      'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
    ];
    const nextWeekDayName = dayNames[nextWeek.getDay()];

    setFormattedDate(`${formatted} | Next Week ${nextWeekDayName}`);
  }, []);

 useEffect(() => {
  if (!pp) return;
const tokenFromUrl = decryptToken(pp);
  const tokenStored = localStorage.getItem('pay_token');
if (tokenFromUrl && tokenStored && tokenFromUrl === tokenStored) {
    // Token matches
    newOrder();
    
  }
}, [pp]);
  return (
    <div style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2'>
    <UpdatesHeader/>
    <div style={{display: lod8 ? 'none' : 'flex' }} className="flex-col items-center justify-center">
   
 {
      lod ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(cart===null || cart===undefined ? (
          <div className='flex items-center'>
     
        
    <p style={{fontWeight:'bold',opacity:0.8}}>Your cart is empty. </p>
        </div>
      ):(
          <div style={{width:'100%'}} className="grid grid-cols-1 md:grid-cols-2 md:max-w-3xl xl:grid-cols-3 xl:max-w-6xl max-auto">
    <section style={{}} className="col-span-2">
    <div className=' flex items-center justify-center' >
    <div style={{width:'100%'}}>
          <Post cart={cart} setCount={setCount} setColour={setColour} setSise={setSise} sise={sise} />
            </div>
    </div>
    </section>
    <section style={{}}>
<h1 className=' font-bold' style={{textAlign:'center'}}>Proceed to checkout</h1>
<div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    <text></text>
    <div className='flex items-center justify-between mt-3'>
        <div className='flex items-center'>
     
        
    <p style={{fontWeight:'bold',opacity:0.8}}>Cart summary </p>
        </div>
    </div>
<div className='flex items-center justify-between mt-3 mb-3'>
       <p className=' font-bold'>Delivery Fee:</p>
       <p className=' font-bold ' >R60</p>
      </div>
    <div className='flex items-center justify-between mt-3 mb-3'>
       <p className=' font-extrabold'>Total: ({cart.products.length} items)</p>
       <p className=' font-extrabold ' style={{color:'#0096FF',fontSize:24}}>R{parseInt(cart.total)+60}</p>
      </div>
      
      <label className="font-semibold">Delivery address:</label>
          <input
            type="text"
            placeholder="Type your delivery address e.g. 56 jorissen st, Braamfontein"
            value={address}
            onChange={handleChangeaddress}
            className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <label className="font-semibold">Phone number:</label>
          <input
            type="text"
            placeholder="Type your phone number e.g. 0823567889"
            value={phone}
            onChange={handleChangePhone}
            className="w-full p-2 mb-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
      <Select
                label="Delivery timeslot"
                placeholder="Select delivery timeslot that suits you best?"
                onChange={handleChangeTimeslot}
                className="w-full"
                style={{background:'white'}}
              >
                {answe.map((animal) => (
                  <SelectItem style={{color:'black'}} key={animal.key}>
                    {animal.label}
                  </SelectItem>
                ))}
              </Select>
<Dropdown>
  <DropdownTrigger>
    <Button variant="bordered" className="capitalize mt-3 text-black">
      See Size Guide
    </Button>
  </DropdownTrigger>

  <DropdownMenu
    className="max-w-screen-md p-4 bg-white text-black"
    aria-label="Size Guide Menu"
    closeOnSelect={false}
  >
    <DropdownItem isReadOnly>
      <div className="space-y-4 text-black">
        <h3 className="text-lg font-semibold text-center text-black">Size Guide</h3>
        <p className="text-sm text-center text-black">
          Based on The North Face international sizing
        </p>

        <div className="flex gap-4 justify-center">
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-2 border rounded text-black bg-white"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-2 border rounded text-black bg-white"
          >
            <option value="tops">Tops</option>
            <option value="bottoms">Bottoms</option>
            <option value="caps">Caps</option>
          </select>
        </div>

        <table className="w-full border text-sm text-black bg-white">
          <thead>
            <tr className="bg-gray-100 text-black">
              {Object.keys(selectedData[0]).map((key) => (
                <th key={key} className="p-2 border capitalize text-black">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {selectedData.map((row, i) => (
              <tr key={i} className="text-center text-black">
                {Object.values(row).map((val, j) => (
                  <td key={j} className="p-2 border text-black">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DropdownItem>
  </DropdownMenu>
</Dropdown>

              <p className=' mt-3' style={{fontSize:12}}>Note: The products will be inspected for quality and damages, if any are found it will be replaced before it gets sent your way.</p>
      {
        lod2 ? (<div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif' className=' sm: w-26 sm:h-10   lg: w-56 lg: h-28' style={{objectFit:'contain'}}/>
    </div>):(<div className='flex items-center my-3'>
      <button onClick={()=>startPayfastCheckout(parseInt(cart.total)+60)} className=' hover:opacity-80' style={{color:'#0096FF',fontWeight:'bolder',fontSize:20}}>Checkout now</button>
       
      </div>)
      }
      
      </div>
    </div>

    <div style={{marginTop:12,marginBottom:12,marginLeft:12,marginRight:12,backgroundColor:'#f5f5f5',borderRadius:8}}>
    <div style={{marginTop:20,marginBottom:12,marginLeft:12,marginRight:12}}>
    <text></text>
    <div className='flex items-center justify-between mt-3'>
        <div className='flex items-center'>
     
        
    <p style={{fontWeight:'bold',opacity:0.8,marginTop:12,marginBottom:12,}}>Benefits </p>
        </div>
    </div>

    <div style={{}}>

      <div style={{display:'flex', alignItems:'center'}}>
      <img src='/images/lockblack.png' className=' sm: w-4 sm: h-4 lg:w-6 lg:h-6 '/>
      <p style={{marginLeft:12}}> Secure checkout </p>
      </div>
      <div style={{display:'flex', alignItems:'center',marginBottom:12}}>
      <img src='/images/truckblack.png' className=' sm: w-4 sm: h-4 lg:w-6 lg:h-6 '/>
      <p style={{marginLeft:12}}> Reliable delivery with live tracking</p>
      </div>
      <div style={{display:'flex', alignItems:'center',marginBottom:12}}>
      <img src='/images/return.png' className=' sm: w-4 sm: h-4 lg:w-6 lg:h-6 '/>
      <p style={{marginLeft:12}}> Same day return & refund</p>
      </div>
    </div>

      </div>
    </div>
    </section>
     </div>
          ))
    }
{
  /**
  $merchant_id = 22340823;
$merchant_key = 'gzgdeyfhvmddx';
$passphrase = 'ndmabunda04L'; // optional but recommended
   */
}
   
    </div>
    <>
            
            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
              <ModalContent>
                {(onClose) => (
                  error===null ? ( lod3 ? (<>
                    <ModalHeader style={{color:'black'}} className="flex flex-col gap-1">Order Processing</ModalHeader>
                    <ModalBody>
                      <div>
          <div className=' my-2' style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <img src='/images/loader.gif'  style={{objectFit:'contain', width:30,height:30}}/>
    </div>
        <p style={{wordBreak:'break-word',color:'black'}}>Please wait, your order is being processed do not leave the page.When everything is done you will be redirected to your order.</p>
     
                      </div>
                    </ModalBody>
                    
                  </>):(<>
                    <ModalHeader style={{color:'black'}} className="flex flex-col gap-1">Order Successful</ModalHeader>
                    <ModalBody>
                      <div>
         
        <p style={{wordBreak:'break-word',color:'black'}}>Your order was successful, view it now in trackorders.</p>
       <button className="mt-4 w-full px-4 py-2 bg-black text-white rounded-lg shadow-md hover:opacity-80 transition duration-300" onClick={() => router.push('/trackorders')}>View Order</button>
                      </div>
                    </ModalBody>
                    <ModalFooter>
                      <Button color="danger" variant="light" onPress={() => router.push('/trackorders')}>
                        Close
                      </Button>
                    </ModalFooter>
                  </>)    ):(    <>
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
                  </>)
              
                )}
              </ModalContent>
            </Modal>
          </>
  </div>
  )
}
