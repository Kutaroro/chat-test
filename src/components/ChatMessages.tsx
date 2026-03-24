"use client";

import { authClient } from "@/app/lib/auth-client";
import { useEffect, useState } from "react";
import CardMessage from "./CardMessage";


export default function ChatMessages(){
    const [messages,setMessages]= useState<Message[]>([]);
    const {data:session}=authClient.useSession();


    useEffect(()=>{
        async function fetchMessages(){
            const request = await fetch("/api/messages");
            if (!request.ok){
                console.log(request.status);
                return;
            }
            const data = await request.json();
            setMessages(data);
        }
        fetchMessages();
        setInterval(fetchMessages,2000);
    },[]);

    if (messages.length === 0) {
        return <p>Aucun message pour le moment.</p>;
    }

    return (
        <div className="flex flex-col gap-2">
            {messages.map((m)=>{
                return <CardMessage key={m._id} m={m} userId={session?.user.id} />;
            })}
        </div>
        );
}