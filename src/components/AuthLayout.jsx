

// it is protection layer ek container hai isme componenet show karne hai ya nahi decide karenge
import React,{useState,useEffect, use} from 'react'
import { set } from 'react-hook-form'
import {useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'

export default function Protected({children,authentication=true}){  //protected function ka name hai not access modifier
    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status) //ye store se ye puch raha hai ki auth ka status kya hai user login hai ya nahi 


    useEffect(()=>{

        //TODO: make it more easy to understand

        // if (authStatus ===true){
        //     navigate("/")
        // } else if (authStatus === false) {
        //     navigate("/login")
        // }
        
        //let authValue = authStatus === true ? true : false

        if(authentication && authStatus!==authentication){
            navigate('/login')
        } else if(!authentication && authStatus !==authentication){
            navigate('/')
        }
        setLoader(false)
    },[authStatus,navigate,authentication])

    return loader ? <h1>Loading...</h1> : <>{children}</>
 
}