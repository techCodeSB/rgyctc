"use client";
import React, { useState } from 'react';
import {
    FaBars, FaUser, FaSignOutAlt,
} from "react-icons/fa";
import { IoSettingsSharp } from 'react-icons/io5';
import { logout } from "@/app/actions/logout.action.js";


const Header = () => {
    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);  // mobile drawer

    const toggleSidebar = () => {
        if (window.innerWidth >= 1024) setCollapsed((v) => !v);
        else setMobileOpen((v) => !v);
    };

    const handleLogout = async () => {
        await logout();
        window.location.href = "/admin/login";
    };



    return (
        <header className="h-16 bg-[#0F172B] flex items-center justify-between px-4 shrink-0">
            <button onClick={toggleSidebar} className="text-white p-2 rounded hover:bg-white/10">
                <FaBars size={20} />
            </button>

            <div className="relative">
                <button onClick={() => setProfileOpen((v) => !v)}>
                    <img src="https://i.pravatar.cc/64?img=12" className="cursor-pointer w-9 h-9 rounded-full ring-2 ring-white" alt="avatar" />
                </button>
                {profileOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg overflow-hidden z-50">
                        <a href='/admin/profile' className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                            <FaUser size={14} /> View Profile
                        </a>
                        <a href='/admin/site-setting' className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                            <IoSettingsSharp size={14} /> Site Setting
                        </a>
                        <button
                            onClick={handleLogout}
                            className="cursor-pointer flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-slate-100 border-t border-slate-100">
                            <FaSignOutAlt size={14} /> Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header;