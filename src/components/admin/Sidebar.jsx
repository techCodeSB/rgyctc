"use client";
import React from 'react'
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
    FaChevronDown, FaBookmark, FaImage, FaCommentAlt, FaCamera,
    FaMapMarkerAlt, FaGraduationCap, FaChalkboardTeacher, FaInfoCircle
} from "react-icons/fa";
import { SiBookstack } from "react-icons/si";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { CiBank } from "react-icons/ci";
import { MdContactPhone } from "react-icons/md";
import { TiHome } from "react-icons/ti";
import { IoIosNotifications } from "react-icons/io";

import Link from 'next/link';

const menu = [
    { label: "Dashboard", icon: TbLayoutDashboardFilled, link: '/admin' },
    { label: "Manage Home", icon: TiHome, link: '/admin/manage-home' },
    { label: "Manage About", icon: FaInfoCircle, link: '/admin/manage-about' },
    { label: "Manage Contact", icon: MdContactPhone, link: '/admin/manage-contact' },
    { label: "Manage Instructor", icon: FaChalkboardTeacher, link: '/admin/manage-instructor' },
    { label: "Notice Board", icon: FaBookmark, link: '/admin/notice' },
    { label: "Banner Management", icon: FaImage, link: '/admin/banner' },
    { label: "Testimonial", icon: FaCommentAlt, link: '/admin/testimonial' },
    { label: "Gallery Management", icon: FaCamera, link: '/admin/gallery' },
    { label: "Manage Bank Details", icon: CiBank, link: '/admin/manage-bank' },
    // { label: "Video Management", icon: FaYoutube },
    // { label: "Online work", icon: FaLink },
    { label: "Center", icon: FaMapMarkerAlt, link: '/admin/center' },
    { label: "Center Request", icon: IoIosNotifications, link: '/admin/center-request' },
    { label: "Course Management", icon: SiBookstack, link: '/admin/manage-course' },
    { label: "Student Management", icon: FaGraduationCap },
];

const Sidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const pathname = usePathname();




    return (
        <>
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`fixed lg:static z-40 h-full bg-[#003E32] flex flex-col transition-all duration-300
                ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
                ${collapsed ? "lg:w-20" : "w-64"}`}
            >
                <div className="flex items-center gap-3 px-4 py-2.5 border-white/20 shrink-0 shadow">
                    <img src="https://i.pravatar.cc/64?img=12" className="w-11 h-11 rounded-full ring-2 ring-white shrink-0" alt="avatar" />
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <button
                                onClick={() => setProfileOpen((v) => !v)}
                                className="flex items-center gap-1 text-white font-semibold text-sm whitespace-nowrap"
                            >
                                Gorachand Maity <FaChevronDown size={12} />
                            </button>
                            <p className="text-xs text-white/80 whitespace-nowrap">Administrator</p>
                        </div>
                    )}
                    {/* <h1 className='text-sm'>Rajeev Gandhi Youth Computer</h1>
                    <h5 className='text-sm'>Training Centre</h5> */}
                </div>

                <nav className="flex-1 overflow-y-auto overflow-x-hidden pb-2 sidebar-scroll">
                    <ul className="text-white text-[13px]">
                        {menu.map(({ label, icon: Icon, link }) => {
                            const isActive =
                                link &&
                                (link === "/admin"
                                    ? pathname === link
                                    : pathname === link || pathname.startsWith(`${link}/`));
                            return (
                                <li key={label}>
                                    <Link
                                        href={link ?? ""}
                                        className={`flex items-center gap-3 whitespace-nowrap transition-colors hover:bg-white/15
                                        ${collapsed ? "justify-center px-0 py-3" : "px-4 py-3"}
                                        ${isActive ? "bg-orange-500" : ""}`}
                                    >
                                        <Icon size={18} className="shrink-0" />
                                        {!collapsed && <span>{label}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </aside>
        </>
    )
}

export default Sidebar