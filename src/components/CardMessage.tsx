import { ImCross } from "react-icons/im";

export default function CardMessage({m, userId}: {m:Message, userId:string|undefined}){

        const isOwn = m.userId === userId;
        
        async function deleteMessage(_id:string , userId:string){
            const request = await fetch("/api/messages",{
                method:"DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ _id, userId })
            });
            if (!request.ok){
                 const data = await request.json();
                console.log(data);
            }
        }

        function handleClick(){
            deleteMessage(m._id, m.userId);
            alert("Message supprimé");
        }

        return (
        <div
            key={m._id}
            className={`flex flex-col text-gray-500 rounded-xl p-4 max-w-xs 
                ${isOwn ? 'items-end bg-blue-900 text-white self-end' : 'items-start bg-white self-start'}`}
            >

            {!isOwn && <p className="font-semibold text-sm">{m.username} </p>}
            {isOwn && <p className="font-semibold text-sm">{isOwn && <button className="mx-2 hover:text-red-500" onClick={handleClick}><ImCross /></button>} Moi</p>}
            <p className="front-medium text-base">{m.content}</p>
            <p className="font-light text-sm"> - {new Date(m.createdAt).toLocaleTimeString("fr-FR")}</p>
        </div>
        );
}