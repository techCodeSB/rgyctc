"use client";
import React from 'react'
import { usePathname } from "next/navigation";
import { FaInfoCircle} from "react-icons/fa";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { TiHome } from "react-icons/ti";

import Link from 'next/link';

const menu = [
    { label: "Dashboard", icon: TbLayoutDashboardFilled, link: '/my-center' },
    { label: "New Admission", icon: FaInfoCircle, link: '/my-center/new-admission' },
    { label: "Manage Payments", icon: FaInfoCircle, link: '/my-center/manage-payments' },
    { label: "Edit Profile", icon: TiHome, link: '/my-center/edit-profile' },
    { label: "Change Password", icon: TiHome, link: '/my-center/change-password' },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <>

            <aside
                className={`fixed lg:static z-40 h-full bg-[#172644] flex flex-col transition-all duration-300
                lg:translate-x-0 w-55`}
            >
                <div className="flex items-center gap-3 px-4 py-1.5 border-white/20 shrink-0 shadow">
                    <img src="/logo.webp" className="w-13.5 h-13.5 rounded-full shrink-0" alt="avatar" />
                    <h1 className='text-2xl font-bold'>RGYCTC</h1>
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
                                        px-4 py-3  ${isActive ? "bg-orange-500" : ""}`}
                                    >
                                        <Icon size={18} className="shrink-0" />
                                        {label}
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