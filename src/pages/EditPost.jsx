import React, {useEffect, useState} from 'react'
import {Container, PostForm} from '../components'
import appwriteService from "../appwrite/config";
import { useNavigate,  useParams } from 'react-router-dom';


function EditPost(){
    const [post,setPosts]=useState(null)
    const {slug}=useParams();//useParams extracts route parameters from the URL so your component knows which resource to show.
    const navigate=useNavigate();

    useEffect(()=>{
        if(slug){
            appwriteService.getPost(slug).then((post)=>{
                if(post){
                    setPosts(post)
                }
            })
        }
        else{
            navigate('/')
        }
    },[slug,navigate])

    return post?(
        <div className='py-8'>
            <Container>
                <PostForm post={post}/>
            </Container>

        </div>
    ):null

}

export default EditPost