import React, { useContext, useState } from 'react'
import { getUserProfilePicApi } from '../Serivces/ProfileSerivces'
import { getUserDataApi } from '../Serivces/AuthSerivces'
import { AuthContext } from '../Context/AuthContext'
import { Button } from '@heroui/react'
import defaultUserImage from '../assets/1.avif'

  
export default function UpdateProfileImage() {
    const {userData,setUserData}= useContext(AuthContext)
    const [Image, setImage] = useState(null)
    const [ImageUrl, setImageUrl] = useState('')

    const UserImage = ImageUrl || userData?.photo || userData?.Image || userData?.image || defaultUserImage
     
    function handleprofileimage(e){
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImageUrl(URL.createObjectURL(file));
        }
    }
  

  async function uploadProfileimage() {
    if (!Image) {
      alert('No image selected')
      return
    }

    const formData = new FormData()
    formData.append('photo', Image)
    const res = await getUserProfilePicApi(formData)
    const newPhoto = res?.user?.photo;
    if (newPhoto) {
      setUserData(prev => ({...prev, photo: newPhoto}))
    }
     else {
      const fresh = await getUserDataApi()
      if (fresh?.message && fresh.user) setUserData(fresh.user)
    }
    setImage(null)
    setImageUrl('')
    alert('Image Updated Successfully! 🎉')
   }


  return (
   <>
   <div className="relative inline-block">
             
              <img src={ImageUrl || UserImage} onError={(e) => e.target.src=UserImage} alt="Profile" className="w-24 h-24 rounded-full mx-auto border-2 border-blue-500" />
              
            
              <label className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full text-white cursor-pointer hover:bg-blue-600 transition-colors shadow-lg">
                <input type="file" onChange={handleprofileimage} className="hidden" />
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              </label>
            </div>

            {ImageUrl && (
              <div className="mt-3 flex gap-2 justify-center">
                <Button size="sm" color="primary" onClick={uploadProfileimage}>Save Image</Button>
                <Button size="sm" variant="flat" color="danger" onClick={() => {setImageUrl(''); setImage(null)}}>Cancel</Button>
              </div>
            )}
   </>
  )
}
