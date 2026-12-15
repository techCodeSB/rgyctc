"use client";
import React, { useEffect, useState } from 'react';
import {
    FaBars, FaUser, FaSignOutAlt,
} from "react-icons/fa";
import { IoSettingsSharp } from 'react-icons/io5';
import { logout } from "@/app/actions/logout.action.js";
import { RiArrowDropDownFill } from "react-icons/ri";



const Header = ({ profileImg }) => {
    const [profileOpen, setProfileOpen] = useState(false);
    const [photo, setPhoto] = useState("");

    useEffect(() => {
        if (profileImg !== undefined) return;
        const controller = new AbortController();
        fetch("/api/profile", { signal: controller.signal })
            .then(response => response.ok ? response.json() : null)
            .then(result => setPhoto(result?.data?.profileImg || ""))
            .catch(() => {});
        return () => controller.abort();
    }, [profileImg]);

    const toggleSidebar = () => {
        window.dispatchEvent(new CustomEvent("admin-sidebar-toggle", {
            detail: { mobile: window.innerWidth < 1024 }
        }));
    };

    const handleLogout = async () => {
        await logout();
        window.location.href = "/iamadmin/login";
    };



    return (
        <header className="h-16 bg-white border-b border-gray-300! shadow flex items-center justify-between px-4 shrink-0">
            <button
                type="button"
                onClick={toggleSidebar}
                className="text-slate-700 p-2 rounded hover:bg-slate-100"
                aria-label="Toggle sidebar"
            >
                <FaBars size={20} />
            </button>

            <div className="relative">
                <button onClick={() => setProfileOpen((v) => !v)}
                    className='flex items-center justify-start gap-2 cursor-pointer'
                >
                    <img src={profileImg || photo || "https://i.pravatar.cc/64?img=12"} className="w-9 h-9 rounded-full object-cover ring-2 ring-white" alt="avatar" />
                    <div>
                        <p className='text-black font-medium text-sm'>Gorachand Maity</p>
                        <p className='text-[10px] text-gray-400 text-start'>Administrator</p>
                    </div>
                    <RiArrowDropDownFill className='text-black'/>
                </button>
                {profileOpen && (
                    <div className="absolute right-0 mt-3.5 w-44 bg-white rounded shadow-lg overflow-hidden z-50">
                        <a href='/iamadmin/profile' className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                            <FaUser size={14} /> View Profile
                        </a>
                        <a href='/iamadmin/site-setting' className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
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
