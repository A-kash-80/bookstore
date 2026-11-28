import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye } from '@fortawesome/free-regular-svg-icons'
import { faCamera, faXmark } from '@fortawesome/free-solid-svg-icons'
import { getSingleBooksAPI, paymentAPI } from '../../services/allAPI'
import { Link, useParams } from 'react-router-dom'
import axiosInstance from '../../api/axiosinstance'


function ViewBook() {
  const [modalStatus,setModalStatus]=useState(false)
  const [bookDetails,setBookDetails]=useState({})
  const {id}=useParams()

  useEffect(()=>{
    getBook()
  },[])

  const getBook=async()=>{
    const res=await getSingleBooksAPI(id)
    console.log(res);
    if(res.status==200){
      setBookDetails(res.data)
    }
  }

  const makePayment=async()=>{
    const res=await paymentAPI(id)
    console.log(res);
    if(res.status==200){
      const {checkoutURL}=res.data
      window.location.href=checkoutURL
    }
    
  }

  return (
    <>
      <UserHeader />

      <div className='md:m-10 m-5'>

        <div className='relative p-5 border shadow'>

            <button onClick={()=>setModalStatus(true)}>
              <FontAwesomeIcon
      icon={faEye}
      className='absolute top-3 right-4 text-gray-700 text-sm'
    />
            </button>

          <div className='md:grid grid-cols-3 gap-15'>

            {/* Book Image */}
            <div className='col-span-1'>
              <img
                src={bookDetails?.imageUrl}
                alt=""
                className='w-60'
              />
            </div>

            {/* Book Information */}
<div className='col-span-2'>

  {/* Book Title */}
  <div className='text-center'>
    <h3 className='font-bold text-2xl'>
      {bookDetails?.title}
    </h3>

    <p className='text-sm text-indigo-500 font-semibold mt-2'>
      - {bookDetails.author}
    </p>
  </div>

  {/* Book Details */}
  <div className='grid md:grid-cols-3 gap-5 mt-10 text-sm font-semibold'>

    <div>
      <p>Publisher : {bookDetails?.publisher}</p>

      <p className='mt-4'>
        Seller Mail : {bookDetails?.sellerEmail}
      </p>
    </div>

    <div>
      <p>Language : {bookDetails?.language}</p>

      <p className='mt-4'>
        Real Price : ₹{bookDetails?.price}
      </p>
    </div>

    <div>
      <p>No. of pages : {bookDetails?.pages}</p>

      <p className='mt-4'>
        ISBN : {bookDetails?.isbn}
      </p>
    </div>

  </div>

  {/* Description */}
  <div className='mt-10 text-sm font-semibold leading-5'>
    <p>
     {bookDetails?.abstract}
    </p>
  </div>

  {/* Buttons */}
  <div className='flex justify-end gap-4 mt-12'>

    <Link to={'/all-books'}>
      <button className='bg-indigo-500 text-white px-7 py-3 rounded'>
        ◀  Back
      </button>
    </Link>

    <button onClick={makePayment} className='bg-green-600 text-white px-7 py-3 rounded'>
      Buy now at ₹{bookDetails?.discountPrice}
    </button>

  </div>

</div>

          </div>

        </div>

      </div>

  {/* Modal */}
{
modalStatus && (
  <div className='fixed inset-0 z-50 bg-gray-500/75 flex items-center justify-center'>

    <div className='w-3/4 md:w-1/2'>

      {/* Modal Header */}
      <div className='flex text-white p-3 bg-black items-center justify-between'>

        <h3>BOOK IMAGE</h3>

        <button onClick={() => setModalStatus(false)}>
          <FontAwesomeIcon
            icon={faXmark}
            className='cursor-pointer'
          />
        </button>

      </div>

      {/* Modal Body */}
      <div className='bg-white p-5 max-h-screen overflow-y-auto'>

        <p className='text-blue-700 mb-4'>
          <FontAwesomeIcon icon={faCamera}  className='text-blue-700 mr-2' />
          Camera clicks of the books in the seller hands 
        </p>

          <div className='md:flex my-4'>
             {/* duplicate image */}
             {
              bookDetails?.uploadImages?.map(filename=>(
                <img src={`${axiosInstance.defaults.baseURL}/uploads/${filename}`} alt="" height={'200px'} width={'200px'} className='mx-5' />
              ))
             }
          </div>

      </div>

    </div>

  </div>
)}
    </>
  )
}

export default ViewBook




