import ChatInput from "@/components/ChatInput";
import ChatMessages from "@/components/ChatMessages";
import LogoutButton from "@/components/LogoutButton";

export default function Chat() {
    return (
        <main className="container mx-auto">
            <div className="flex flex-col">
                <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50"> 
                    CHAT !
                    <LogoutButton />
                    <ChatMessages />
                    <ChatInput/>        
                </h1>
            </div>
        </main>
    );
}