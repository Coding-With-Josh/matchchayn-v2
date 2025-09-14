import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white">
      <Button>
        <Link href="/login">Login</Link>
      </Button>
      <Button className="mt-4">
        <Link href="/start">Register</Link>
      </Button>
         </div>
  );
}
