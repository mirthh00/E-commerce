'use client'
import BottomTabs from "@/components/BottomTabs";
import Homeheader from "@/components/Homeheader";
import Products from "@/components/Products";
import { getUsers } from "@/graphql/queries";
import { Tab, Tabs } from "@nextui-org/react";
import { generateClient } from "aws-amplify/api";
import { getCurrentUser } from "aws-amplify/auth";
import { useEffect, useState } from "react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure,} from "@nextui-org/react"
import { motion, AnimatePresence } from 'framer-motion'
import SearchHeader from "@/components/SearchHeader";
import config from '../amplifyconfiguration'; 
import { Amplify} from 'aws-amplify';
import { Hub } from 'aws-amplify/utils';

Amplify.configure(config);

const slogans = [
  "Find Your Next Outfit",
  "New Daily Looks",
  "We Style So You Do Not Have To",
  "Limited So You Stand Out",
  "You Deserve To Look Good"
]
export default function Home() {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const [user,setUser] = useState(null)
    const [lod,setLod] = useState(false)
    const [error,setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState('');
const [searchTags, setSearchTags] = useState([]);
const parseTags = (query) => {
  const knownTags = ['beige', 'white', 'blue', 'date', 'night', 'brunch', 'elegant', 'sweater', 'casual', 'jogger', 'dress', 'men', 'women'];
  const lowered = query.toLowerCase();
  const tags = knownTags.filter(tag => lowered.includes(tag));
  return tags;
};
const handleSearch = (query) => {
  setSearchQuery(query);
  const tags = parseTags(query);
  setSearchTags(tags);
};
    const client = generateClient({ authMode: 'apiKey' });
   const oneUser = async () => {
  setLod(true);
  try {
    let currentUser = null;

    try {
      currentUser = await getCurrentUser(); // can fail if not signed in
    } catch (authError) {
      // Not signed in
      setUser(null);
      setLod(false);
      return;
    }

    if (!currentUser || !currentUser.userId) {
      setUser(null);
      setLod(false);
      return;
    }

    const id = currentUser.userId;

    const res = await client.graphql({
      query: getUsers,
      variables: { id }
    });

    setUser(res.data.getUsers);
    setLod(false);
  } catch (error) {
    setLod(false);
    const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
    setError(errorMsg);
    onOpen();
  }
};


   
      const [index, setIndex] = useState(0)

  
     const [greeting, setGreeting] = useState('');

     useEffect(() => {
       const getGreeting = () => {
         const now = new Date();
         const hours = now.getHours();
         if (hours >= 0 && hours < 12) {
           return 'Good Morning';
         } else if (hours >= 12 && hours < 18) {
           return 'Good Afternoon';
         } else {
           return 'Good Evening';
         }
       };
   
       setGreeting(getGreeting());
     }, []);
     useEffect(()=>{
      oneUser()
   
    
    },[])
    useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slogans.length)
    }, 300000) // 5 minutes

    return () => clearInterval(interval)
  }, [])
  useEffect(() => {
  const unsubscribe = Hub.listen('auth', ({ payload }) => {
    if (payload.event === 'signOut') {
      window.location.reload();
    }
  });

  return () => {
    unsubscribe(); // Cleanup on unmount
  };
}, []);
  return (
    <main style={{backgroundColor:'white',color:'black'}} className="flex min-h-screen flex-col py-2 ">
   <Homeheader user={user}/>
   <BottomTabs user={user}/>
   <div className="flex items-center justify-center">
   <div className=" w-full">
    <section className="">
  {
  lod ? (
    <div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
       
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>
  ) : user ? (
    <div className="flex items-center justify-center mt-2 text-center">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold whitespace-nowrap overflow-hidden text-ellipsis">
  {greeting}, {user.username}
</h1>
        <div className="relative mt-2 h-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.8, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="absolute text-lg sm:text-xl font-semibold opacity-80"
            >
              {slogans[index]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center mt-2 text-center">
      <div>
        <div className="flex flex-wrap justify-center items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold">{greeting},</h1>
          <a href="/signup" className="text-blue-500 hover:opacity-80 text-xl sm:text-2xl font-bold">Sign Up</a>
          <h1 className="text-xl sm:text-2xl font-bold">|</h1>
          <a href="/login" className="text-blue-500 hover:opacity-80 text-xl sm:text-2xl font-bold">Sign In</a>
        </div>
        <div className="relative mt-2 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="absolute text-lg sm:text-xl font-semibold opacity-80"
            >
              {slogans[index]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}


<SearchHeader onSearch={handleSearch}/>
<div className="flex w-full flex-col my-4">
      <Tabs aria-label="Options" style={{display:'flex',alignItems:'center',justifyContent:'space-evenly'}}>
        <Tab key="photos" title="Women">
        <div>
      <Products me={user} tag="Women" searchTags={searchTags}/>
      </div>
              
        </Tab>
        <Tab key="music" title="Men">
        <div>
      <Products me={user} tag="Men" searchTags={searchTags}/>
      </div>
        </Tab>
        {
          /**   <Tab key="musicc" title="Home+Living">
        <div>
      <Products me={user} tag="products" searchTags={searchTags}/>
      </div>
        </Tab>*/
        }
      
        
      </Tabs>
    </div> 
    </section>
   
   </div>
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
    </main>

  );
}
