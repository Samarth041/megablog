import React ,{useCallback} from 'react'
import {useForm} from "react-hook-form"
import { Button, Input, RTE, Select } from "../index.js";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";


//jo control hame useFOrm se mil raha hai wahi ham RTE me pass karenge
export default function Postform({post}){
    const {register,handleSubmit,watch,setValue,control,getValues}=useForm({
        degfaultValues:{
            title: post?.title || "",
            slug: post?.slug || "",
            status: post?.status || "active",
            content: post?.content || ""
        }
    })
    const navigate=useNavigate();
    const userData=useSelector((state)=>state.auth.userData);

    const submit=async(data)=>{
        /**When the form is submitted,
if we are editing an existing post,
and if the user selected an image,
then upload that image to Appwrite */
        if(post){ //if post is there then update
            const file=data.image[0]? await appwriteService.uploadFile(data.image[0]):null;
        
        //purani image ko delete karne ke liye
            if(file){
                appwriteService.deleteFile(post.featuredImage);
            }

            const dbPost=await appwriteService.updatePost(post.$id,{ //how the parameters are passed check in update post slug  {then data}
                ...data,
                featuredImage : file ? file.$id : undefined
            });

            if(dbPost){
                navigate(`/post/${dbPost.$id}`)
            }
        }else{ //create new post
            const file = await appwriteService.uploadFile(data.image[0]);

            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;
                const dbPost = await appwriteService.createPost({ ...data, userId: userData.$id });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            }
        }

    }

    const slugTransform=useCallback((value)=>{
        if(value && typeof value==="string"){
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        }
        return "";
    },[])

    React.useEffect(()=>{
        //Whenever the title field changes, automatically update the slug field with a transformed version of the title.
        const subscription=watch((value,{name})=>{
            if(name==="title"){
                setValue("slug",slugTransform(value.title),{shouldValidate:true});
            }
        });
        return () => subscription.unsubscribe(); //memory management
    },[watch,slugTransform,setValue]);

    return(
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )

    
}