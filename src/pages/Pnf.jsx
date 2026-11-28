import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routerContext } from '../context/RouterGuardContext'

function Pnf() {

const {role,authorizedUser}=useContext(routerContext)
const navigate=useNavigate()
const backtoHome=()=>{
  if(role=='user'){
    navigate('/')
  }
  else{
    navigate('/admin-dashboard')
  }
}
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50 px-5 py-14">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl" />

      <section className="relative flex w-full max-w-4xl flex-col items-center rounded-3xl border border-white/80 bg-white/75 px-6 py-10 text-center shadow-[0_24px_80px_-32px_rgba(120,53,15,0.25)] backdrop-blur-sm sm:px-12 sm:py-12">
        <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
          Error 404
        </span>
        <img
          src="https://cdn.svgator.com/images/2024/04/walking-investigator-animation-in-404-error-page.gif"
          alt="A character searching for a missing page"
          className="my-3 w-56 drop-shadow-sm sm:w-72"
        />
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          This page is off the shelf
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-gray-600 sm:text-base">
          Sorry, we couldn't find the page you were looking for. The link may be outdated, or the page may have moved.
        </p>
        {authorizedUser ? (
          <button
            onClick={backtoHome}
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-gray-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Back to home
          </button>
        ) : (
          <Link
            to="/"
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-gray-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Back to home
          </Link>
        )}
      </section>
    </main>
  )
}

export default Pnf
