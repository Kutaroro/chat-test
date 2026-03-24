import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hiiiiiii !",
  description: "Page Hi 'v'",
};

export default function Home() {
  return (
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
      Hiiiiii !
    </h1>
  );
}
