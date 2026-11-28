import React, { useEffect } from 'react'
import UserHeader from '../components/UserHeader'
import { Link } from 'react-router-dom'
import { verifyPaymentAPI } from '../../services/allAPI'

function PaymentSuccess() {

  useEffect(()=>{
    verifyPayment()
  },[])


const verifyPayment=async()=>{
const sessionId = new URLSearchParams(window.location.search).get("session_id")
const res=await verifyPaymentAPI({sessionId})
console.log(res);

}

  return (
    <>
        <UserHeader />
        <div className='container min-h-screen flex justify-center items-center'>
          <div className='md:grid md:grid-cols-2 p-20 justify-items-center items-center my-10'>
            <div>
              <h1 className='text-4xl text-blue-700 font-bold'>Congratulations!!!</h1>
              <p className='text-2xl my-10'>Thank you for purchasing with Bookstore.Hope you have a good time with us.</p>
              <Link className='bg-blue-700 flex items-center w-40 p-2 rounded text-white' to='/all-books'>
                Explore More Books
              </Link>
            </div>
            <div className='flex justify-center items-center'>
              <img src="https://i.pinimg.com/originals/20/b8/1e/20b81edb88baba24e4a0e5c527c6a1f2.gif" alt="" />
            </div>
          </div>
        </div>
    </> 
  )
}

export default PaymentSuccess
