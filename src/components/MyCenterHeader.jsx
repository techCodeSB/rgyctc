"use client";
import React from 'react';
import { centerLogout } from "@/app/actions/logout.action.js";


const Header = () => {
    const handleLogout = async () => {
        await centerLogout();
        window.location.href = "/my-center/login";
    };



    return (
        <header className="h-16 bg-[#0F172B] flex items-center justify-end px-4 shrink-0">
            <div className="relative">
                <button onClick={handleLogout} className='bg-orange-400 p-2 rounded cursor-pointer text-sm hover:bg-orange-300'>
                    Logout
                </button>
            </div>
        </header>
    )
}

export default Header;