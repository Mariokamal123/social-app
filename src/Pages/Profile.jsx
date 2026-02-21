import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../Context/AuthContext'
import PostCard from '../Componet/PostCard'
import { getUserPostsApi } from '../Serivces/PostSerivces'
import LoadingScreen from '../Componet/LoadingScreen'

import { Button, Input } from '@heroui/react'
import UpdateProfileImage from '../Componet/UpdateProfileImage'

export default function Profile() {
 const {userData}= useContext(AuthContext)
  const [posts, setPosts] = useState([])
 const [isLoading, setIsLoading] = useState(false)
  
 async function getUserPosts() {
  if (!userData?._id) return
  setIsLoading(true)
  const res = await getUserPostsApi(userData._id)
  setPosts(res.posts)
  setIsLoading(false)
 }

 useEffect(() => {
    getUserPosts()
 }, [userData])

return (
  <>
     <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="bg-white rounded-md shadow-md py-5 px-3 my-5 text-center"> 
            <UpdateProfileImage/>
            <h1 className="font-bold text-xl mt-3">{userData?.name}</h1>
            <p className="text-gray-500 text-sm">{userData?.email}</p>
          </div>
        </div>
          
        <div className="md:col-span-8 lg:col-span-9">
          <div className="bg-gray-50 rounded-md shadow-inner p-5 my-5">
            <h2 className="text-lg font-semibold mb-4">My Posts</h2>
            {isLoading ? <LoadingScreen/> : posts.map((post) => <PostCard key={post._id} post={post} callBack={getUserPosts} />)}
      
           </div>
        </div>
      </div>
    </div>
    </>
  )
}
 
  
