import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'
/**
 * When a user clicks Logout, three different things must happen:

❌ Backend session must be destroyed
(Appwrite → account.deleteSession())

❌ Frontend global state must be cleared
(Redux → user is no longer logged in)

❌ UI must update everywhere
(Navbar, routes, profile, etc.)

Your Logout button is the trigger point for all three.
 */

function LogoutBtn() {
    const dispatch=useDispatch();
    const logoutHandler=()=>{
        authService.logout().then(()=>{
            dispatch(logout());
        })
    }
  return (
    <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' onClick={logoutHandler}>Logout</button>
  )
}

export default LogoutBtn