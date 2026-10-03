"use client";
import React from 'react';
import { logout } from "@/app/actions/logout.action.js";


const Header = () => {
    const handleLogout = async () => {
        await logout();
        window.location.href = "/admin/login";
    };



    return (
        <header className="h-16 bg-[#0F172B] flex items-center justify-end px-4 shrink-0">
            <div className="relative">
                <button>
                    <img src="/public/logo.webp" className="cursor-pointer w-9 h-9 rounded-full ring-2 ring-white" alt="avatar" />
                </button>
            </div>
        </header>
    )
}

export default Header;