import React from 'react'
import Message from './Message'

export default function Messages() {
    const posts =[ {
        id:'2',
        username:'hhhnnnnn',
        userimage:'/images/2.jpg',
        img:'/images/2.jpg',
        caption:"Depression is a significant challenge for many university students, but it doesn't have to define their university experience. By understanding the factors that contribute to depression and taking proactive steps to seek help and support, students can navigate their academic journey with resilience and hope. Universities, too, have a vital role to play in fostering a supportive environment that prioritizes mental health and well-being. Together, we can break the silence and stigma surrounding depression and ensure that every student has the opportunity to thrive.",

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
        caption:"Depression is a significant challenge for many university students, but it doesn't have to define their university experience. By understanding the factors that contribute to depression and taking proactive steps to seek help and support, students can navigate their academic journey with resilience and hope. Universities, too, have a vital role to play in fostering a supportive environment that prioritizes mental health and well-being. Together, we can break the silence and stigma surrounding depression and ensure that every student has the opportunity to thrive.",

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
    <div className='flex-wrap' style={{width:'99%'}}>
    {posts.map((post)=>(
<Message key={post.id} id={post.id} username={post.username}
userimage={post.userimage} img={post.img} caption={post.caption} />
))}
</div>
  )
}
