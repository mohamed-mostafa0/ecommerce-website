import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return <>
  
  <div className="min-h-[1300px] flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Outlet /> 
      </main>

      <Footer />
    </div>
  
  
  </>
}
