import conf from  '../conf/conf'
 
import { Client, ID,Databases,Storage,Query } from "appwrite";
import { Permission, Role } from "appwrite";
export class Service{

    client=new Client();
    databases;
    bucket; //storage

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases=new Databases(this.client);
        this.bucket=new Storage(this.client);
    }

    async createPost({title,slug,content,featuredImage,status,userId}){
        try{
            return await this.databases.createDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteTableId,
                documentId: slug,
                data: {
                    title, 
                    content,
                    featuredImage,
                    status,
                    userId,
                },
            });
        }catch(error){
            console.log("Appwrite Servics :: createPost :: error",error);
        }
    }

    //updatePost(IDENTIFIER, CHANGES)-->slug is an identifier

    async updatePost(slug ,{title,content,featuredImage,status}){
        try{
            return await this.databases.updateDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteTableId,
                documentId:slug,
                data:{
                    title,
                    content,
                    featuredImage,
                    status
                },
            })
        }catch(error){
            console.log("Appwrite error :: updatePost :: error",error)
        }
    }

    async deletePost(slug){
        try{
            await this.databases.deleteDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteTableId,
                documentId: slug,
            });

            return true; //ye true aa gaya ab frontend ke upar hai ki wo kaise handle  karega delete hone ke baad
        }catch(error){
            console.log("Appwrite error :: deletePost :: error",error)
            return false;
        }
    }
    //to get singlePost
    async getPost(slug){
        try{
            return await this.databases.getDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteTableId,
                documentId: slug,
            })
        }catch(error){
            console.log("Appwrite error :: getPost :: error ",error);
            return false;
        }
    }

    //to get allPost whose status is active
    async getPosts(queries=[Query.equal("status","active")]){
        try{
            return await this.databases.listDocuments({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteTableId,
                queries,
            });
        }catch(error){
            console.log("Appwrite error :: getPosts:: error ",error);
            return false;
        }
    }

    //file upload services
    async uploadFile(file){
        try{
            return await this.bucket.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file,
                permissions: [
                    Permission.read(Role.any()),   // 👈 public read (VERY IMPORTANT)
                    Permission.write(Role.users()) // logged-in users can modify
                ],
                
            })
        }catch(error){
            console.log("Appwrite error :: uploadFile:: error ",error);
            return false;
        }
    }

    //delete file
    async deleteFile(fileId){
        try{
            await this.bucket.deleteFile({
                bucketId:conf.appwriteBucketId,
                fileId,
            })
            return true;
        }catch(error){
            console.log("Appwrite service :: deleteFile :: error",error);
            return false;
        }
    }

    getFilePreview(fileId) {
    // Check if fileId exists
    if (!fileId) return null;
    
    try {
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId,
            800,
            500,
            'center',
            90
        ).href || this.bucket.getFileView(conf.appwriteBucketId, fileId);
    } catch (error) {
        console.log("Error getting file preview:", error);
        return null;
    }


}

    
}

const service=new Service()

export default service;