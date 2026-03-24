"use client";

import { authClient } from "@/app/lib/auth-client";
import { useEffect, useState } from "react";

interface Message {
    
  _id: string;
  content: string;
  createdAt: string;
  userId: string;
  username: string;
}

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
                const isOwn = m.userId === session?.user.id;
                return (
                <div
                    key={m._id}
                    className={`flex flex-col text-gray-500 rounded-xl p-4 max-w-xs 
                        ${isOwn ? 'items-end bg-blue-900 text-white self-end' : 'items-start bg-white self-start'}`}
                    >

                    {!isOwn && <p className="font-semibold text-sm"> {m.username}</p>}
                    {isOwn && <p className="font-semibold text-sm"> Moi</p>}
                    <p className="front-medium text-base">{m.content}</p>
                    <p className="font-light text-sm"> - {new Date(m.createdAt).toLocaleTimeString("fr-FR")}</p>
                </div>
                );
            })}
        </div>
        );
}