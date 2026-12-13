"use client";
import React, { useEffect } from 'react'
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
    FaBookmark, FaImage, FaCommentAlt, FaCamera,
    FaMapMarkerAlt, FaGraduationCap, FaChalkboardTeacher, FaInfoCircle, FaRupeeSign
} from "react-icons/fa";
import { SiBookstack } from "react-icons/si";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { CiBank } from "react-icons/ci";
import { MdContactPhone } from "react-icons/md";
import { TiHome } from "react-icons/ti";
import { FaClipboardList } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";
import { IoIosImages } from "react-icons/io";


import Link from 'next/link';

const menu = [
    { label: "Dashboard", icon: TbLayoutDashboardFilled, link: '/iamadmin' },
    { label: "Manage Home", icon: TiHome, link: '/iamadmin/manage-home' },
    { label: "Manage About", icon: FaInfoCircle, link: '/iamadmin/manage-about' },
    { label: "Manage Contact", icon: MdContactPhone, link: '/iamadmin/manage-contact' },
    { label: "Manage Instructor", icon: FaChalkboardTeacher, link: '/iamadmin/manage-instructor' },
    { label: "Notice Board", icon: FaClipboardList, link: '/iamadmin/notice' },
    { label: "Banner Management", icon: FaImage, link: '/iamadmin/banner' },
    { label: "Testimonial", icon: FaCommentAlt, link: '/iamadmin/testimonial' },
    { label: "Gallery Management", icon: IoIosImages, link: '/iamadmin/gallery' },
    { label: "Manage Bank Details", icon: CiBank, link: '/iamadmin/manage-bank' },
    { label: "Center", icon: FaMapMarkerAlt, link: '/iamadmin/center' },
    { label: "Center Request", icon: IoIosNotifications, link: '/iamadmin/center-request' },
    { label: "Center Payments", icon: FaRupeeSign, link: '/iamadmin/center-payments' },
    { label: "Course Management", icon: SiBookstack, link: '/iamadmin/manage-course' },
    { label: "Student Management", icon: FaGraduationCap, link: '/iamadmin/manage-student' },
    { label: "Manage Exam Marks", icon: FaGraduationCap, link: '/iamadmin/manage-marks' },
];

const Sidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleToggle = (event) => {
            if (event.detail?.mobile) {
                setMobileOpen((open) => !open);
            } else {
                setCollapsed((value) => !value);
            }
        };

        window.addEventListener("admin-sidebar-toggle", handleToggle);
        return () => window.removeEventListener("admin-sidebar-toggle", handleToggle);
    }, []);



    return (
        <>
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`fixed lg:static z-40 h-full bg-[#002677] flex flex-col transition-all duration-300
                ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
                ${collapsed ? "lg:w-20" : "w-55"}`}
            >
                <div className="flex items-center gap-3 px-4 py-2.5 border-white/20 shrink-0 shadow">
                    <img src="https://i.pravatar.cc/64?img=12" className="w-11 h-11 rounded-full ring-2 ring-white shrink-0" alt="avatar" />
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <h1 className='text-3xl text-center font-bold'>RGYCTC</h1>
                        </div>
                    )}
                </div>

                <nav className="flex-1 overflow-y-auto overflow-x-hidden pb-2 sidebar-scroll">
                    <ul className="text-white text-[13px]">
                        {menu.map(({ label, icon: Icon, link }) => {
                            const isActive =
                                link &&
                                (link === "/iamadmin"
                                    ? pathname === link
                                    : pathname === link || pathname.startsWith(`${link}/`));
                            return (
                                <li key={label} className='border-b border-blue-900'>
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