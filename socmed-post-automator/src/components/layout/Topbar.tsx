'use client';

import { useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function Topbar() {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);
  
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="border-b border-[var(--beige)]/20 bg-[var(--panel)] px-6 py-3 flex items-center justify-between"
    >
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-xl hover:bg-[var(--beige)]/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </button>
        <h2 className="text-lg font-medium">Dashboard</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl hover:bg-[var(--beige)]/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 hover:opacity-80"
          >
            <div className="h-8 w-8 rounded-full bg-[var(--beige)] overflow-hidden flex items-center justify-center">
              {session?.user?.image ? (
                <Image 
                  src={session.user.image} 
                  alt="User" 
                  width={32} 
                  height={32} 
                />
              ) : (
                <span className="text-white font-medium text-sm">
                  {session?.user?.name?.charAt(0) || "U"}
                </span>
              )}
            </div>
            <span className="text-sm font-medium">{session?.user?.name || "User"}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {showDropdown && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-48 py-2 bg-white rounded-xl shadow-lg border border-[var(--beige)]/20 z-10"
            >
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="block w-full text-left px-4 py-2 text-sm text-[var(--ink)] hover:bg-[var(--beige)]/10"
              >
                Sign Out
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
