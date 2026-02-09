import React from 'react'
import Login from '../signinAndSignupForm/signInAndSignupForm'
import { Navigate } from 'react-router-dom'

export default function Authorization({children}) {

    if(!localStorage.getItem('token')) return <Navigate to='/signin'/>

  return children
}
