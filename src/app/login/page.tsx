"use client";

import { useState } from "react";
import PacmanLoader from "react-spinners/PacmanLoader";
import { authClient } from "../lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginPage(){

     const [name,setName] = useState("");
        const [email,setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [loading, setLoading] = useState(false);
        const router= useRouter();



        async function handleSubmit(e: React.SubmitEvent){
            e.preventDefault();
            setLoading(true);
            const {error} = await authClient.signIn.email({email,password});
            if(error){
                console.error(error);
                alert(error.message);
                setLoading(false);
            }else{
                router.push("/chat");
            }
            
        }

        return(
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
                <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
                <button type="submit" disabled={loading}>
                    {loading ? <PacmanLoader color="white"/> : "Se connecter"}
                </button>
            </form>
        )
}