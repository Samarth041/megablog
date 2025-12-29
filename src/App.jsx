import { useDispatch } from 'react-redux';
import authService from "./appwrite/auth"
import React, { useState,useEffect } from 'react';
import './App.css'
import { login,logout } from './store/authSlice'; 
import { Footer, Header } from './components';
import { Outlet } from 'react-router-dom';

function App() {
  const [loading, setLoading] = useState(true); //shuru me to loadih ho hi rahi hogi ; jab data aa jayega to use effect ke through ham loading off kar denge

  const dispatch=useDispatch();

  useEffect(() => {
    authService.getCurrentUser()
    .then((userData)=>{
      //agar user mil gaya to use redux store me daal denge
      if(userData){
        dispatch(login({userData}));
      }else{
        dispatch(logout());
      }
    })
    .finally(()=>setLoading(false)); //chahe user mile ya na mile loading false kar denge
  },[])

  return !loading ? (
    <div className ="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className='w-full block'>
        <Header /> 
        <main> 
         todo <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}

export default App
