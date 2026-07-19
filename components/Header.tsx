'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";


function Header() {
    const pathname = usePathname();
    const isDashboard = pathname.startsWith("/chat");

  return (
    <><header className="flex items-center justify-between px-4 h-15 sm:px-6">
          <Link href="/chat" className="font-medium uppercase tracking-widest">
              PulseChat
          </Link>
      
      <div className="flex items-center gap-2">
        
        {/* <Link href="/sign-up">
            <Button variant="outline" className="bg-white text-black transition-all duration-200 hover:scale-105">
            Sign Up
            </Button>
        </Link> */}

        <Link href="/sign-in">
            <Button variant="outline" className="bg-white text-black transition-all duration-200 hover:scale-105">
            Log In
            </Button>
        </Link>

          </div></header></>
  );
}

export default Header