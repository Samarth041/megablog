import conf from  '../conf/conf'
 
import { Client, Account, ID } from "appwrite";
//maintaining class so sthat it handle abstraction + Loose Coupling
export class AuthService{ //class
    client=new Client();
    account;


    //
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account=new Account(this.client);
    }
    //we are writing code such that in futuure if i have to change from appwrite to any other service then we can easily shift it

    //sare methods hame documentation se pata chal rahe hai jaise account create karne ke liye .create use kar rahe hai , dusra method hai .createEmailSession ye sab documentation se ho
    async createAccount({email,password,name}){
        //from documentation we know that first field will be unique id 
        try{
            const userAccount=await this.account.create({userId:ID.unique(),
                email,
                password,
                name
            });
            if(userAccount){
                //agar account ban gaya hai to login bhi kara hi dete hai uska hi method aage likhenge
                return this.login({email,password});

            }else{
                return userAccount;
            }
        }catch(error){
            throw error;
        }
    }

    async login({email,password}){
        try{
            //jo bhi value ham return kar rahe hai wp ham frontend me get karenge ar dekhenge
            return await this.account.createEmailPasswordSession({
                email,
                password,
            });
        }catch(error){
            throw error;
        }
    }
    async getCurrentUser(){
        try{
             return await this.account.get();
        }catch(error){
            console.log("Appwrite servic :: getCurrentUser :: error ",error);
        }
        return null;
    }
    //deletesession and deleteSessions are two different things deleteSessions will logout from all devices(like instagram) while .deleteSession('current') will delete from the only current device
    async logout(){
        try{
            await this.account.deleteSessions()
        }catch(error){
            console.log("Appwrite servic :: logout :: error ",error);
        }
    }
} 

/*
Your AuthService is an abstraction layer.
React never talks directly to Appwrite.

React UI
   ↓
AuthService  ← abstraction
   ↓
Appwrite / Firebase / Supabase
*/

//We write an abstraction layer so that changing the backend service requires changing code in one place, not everywhere.

const authService=new AuthService();

export default authService;




 