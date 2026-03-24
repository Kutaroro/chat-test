"use client";

import { useState } from "react";
import { authClient } from "../lib/auth-client";
import PacmanLoader from "react-spinners/PacmanLoader";

export default function RegisterPage(){
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.SubmitEvent){
        e.preventDefault();
        setLoading(true);
        const {error} = await authClient.signUp.email({name,email,password});
        if(error){
            console.error(error);
            alert(error.message);
        }else{
            e.target.reset();
        }
        setLoading(false);
        
        

    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
            <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
            {/* <PacmanLoader color="white"/> */}
            <button type="submit" disabled={loading}>
                {loading ? <PacmanLoader color="white"/> : "S'inscrire"}{""}
            </button>
        </form>


    )
}