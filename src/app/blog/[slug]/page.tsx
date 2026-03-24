import type { Metadata } from "next";
import LikeButton from "@/app/ui/like-button";

export const metadata: Metadata = {
  title: ":D",
  description: ":D",
};

export default async function Hehe({
    params,
}:
    { params: Promise<{ slug: string }> 
}) {
    const { slug } = await params;
  return (
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
      :D  {slug}
      <LikeButton />
    </h1>
    
  );
}
