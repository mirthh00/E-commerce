import React from 'react'
import Request from './Request'

export default function Requests() {
    const posts =[ {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/2.jpg',
        img:'/images/2.jpg',
        caption:"Depression is a significant challenge for many university students,",

    },
    {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/3.jpg',
        img:'/images/3.jpg',
        caption:'jjjjjjjjjjjjjjjjjjjjjjjjjjjjjnnnnnnnnnnnnnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbggggggggggggggggg',

    },
    {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/4.jpg',
        img:'/images/4.jpg',
        caption:'jjjjjjjjjjjjjjjjjjjjjjjjjjjjjnnnnnnnnnnnnnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbggggggggggggggggg',

    },
    {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/2.jpg',
        img:'/images/2.jpg',
        caption:"Depression is a significant challenge for many university students, ",

    },
    {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/3.jpg',
        img:'/images/3.jpg',
        caption:'jjjjjjjjjjjjjjjjjjjjjjjjjjjjjnnnnnnnnnnnnnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbggggggggggggggggg',

    },
    {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/4.jpg',
        img:'/images/4.jpg',
        caption:'jjjjjjjjjjjjjjjjjjjjjjjjjjjjjnnnnnnnnnnnnnnnnnnnnnnnnnnbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbggggggggggggggggg',

    },
]
  return (
    <div className='flex items-center justify-center flex-wrap'>
    {posts.map((post)=>(
<Request key={post.id} id={post.id} username={post.username}
userimage={post.userimage} img={post.img} caption={post.caption} />
))}
</div>
  )
}
