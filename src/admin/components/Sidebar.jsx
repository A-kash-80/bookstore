import { faBook, faGear, faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosinstance'


function Sidebar() {
    const defaultUserDp = 'https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg'
   const [userDp, setuserDp] = useState('')
   const [userName, setuserName] = useState('')
      useEffect(() => {
          if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setuserDp(user.picture)
      setuserName(user.username)
    }
      },[]);
  return (
    <>
    <div className=' flex items-center justify-center bg-blue-200 p-5 flex-col'>
        <img src={!userDp ? defaultUserDp : /^https?:\/\//i.test(userDp) ? userDp : `${axiosInstance.defaults.baseURL.replace(/\/$/, "")}/uploads/${userDp.replace(/^\/+/, "")}`} alt="" className='w-30'/>
        <h2 className='text-xl mt-4 font-bold'>{userName}</h2>
        <div className=' md-7 flex items-center justify-center p-5 flex-col'>
          <Link to={'/admin-dashboard'} className='font-bold text-xl my-2'> <FontAwesomeIcon icon={faHome}></FontAwesomeIcon>Home</Link>
          <Link to={'/admin-resource'} className='font-bold text-xl my-2'> <FontAwesomeIcon icon={faBook}></FontAwesomeIcon>All Books</Link>
          <Link to={'/admin-settings'} className='font-bold text-xl my-2'> <FontAwesomeIcon icon={faGear}></FontAwesomeIcon>Settings </Link>
        </div>
    </div>  
    </>
  )
}

export default Sidebar