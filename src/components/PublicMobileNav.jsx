"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const PublicMobileNav = ({ courseCategories = [] }) => {
    const [open, setOpen] = useState(false);
    const [coursesOpen, setCoursesOpen] = useState(false);
    const [centersOpen, setCentersOpen] = useState(false);
    const [studentOpen, setStudentOpen] = useState(false);

    useEffect(() => {
        const closeMenu = () => setOpen(false);
        window.addEventListener("resize", closeMenu);
        return () => window.removeEventListener("resize", closeMenu);
    }, []);

    const closeMenu = () => setOpen(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                className="md:hidden text-white ml-auto hover:text-brand-orange focus:outline-none transition-colors p-2"
                aria-label="Toggle mobile menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
            >
                <i className={`fas ${open ? "fa-xmark" : "fa-bars"} text-2xl`} />
            </button>

            {open && (
                <div
                    id="mobile-menu"
                    className="md:hidden bg-slate-900 border-t border-slate-800 absolute top-full left-0 w-full shadow-xl"
                >
                    <nav className="px-6 py-4 flex flex-col space-y-4 max-h-[80vh] overflow-y-auto">
                        <Link href="/" onClick={closeMenu} className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800">Home</Link>
                        <Link href="/about-us" onClick={closeMenu} className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800">About Us</Link>

                        <div className="border-b border-slate-800 py-1">
                            <button type="button" onClick={() => setCoursesOpen((value) => !value)} className="w-full text-left text-brand-lightBg font-medium flex items-center justify-between">
                                <span>Courses</span>
                                <i className={`fas fa-chevron-down text-xs transition-transform ${coursesOpen ? "rotate-180" : ""}`} />
                            </button>
                            {coursesOpen && (
                                <div className="pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                    {courseCategories.map((category) => (
                                        <Link key={category._id} href={`/course/${category._id}`} onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">
                                            {category.categoryName}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="border-b border-slate-800 py-1">
                            <button type="button" onClick={() => setCentersOpen((value) => !value)} className="w-full text-left text-brand-lightBg font-medium flex items-center justify-between">
                                <span>Centers</span>
                                <i className={`fas fa-chevron-down text-xs transition-transform ${centersOpen ? "rotate-180" : ""}`} />
                            </button>
                            {centersOpen && (
                                <div className="pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                    <Link href="/centers" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">Center List</Link>
                                    <Link href="/center-request" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">New Center</Link>
                                    <Link href="/center-franchise" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">Franchise Enquiry</Link>
                                </div>
                            )}
                        </div>

                        <div className="border-b border-slate-800 py-1">
                            <button type="button" onClick={() => setStudentOpen((value) => !value)} className="w-full text-left text-brand-lightBg font-medium flex items-center justify-between">
                                <span>Student Zone</span>
                                <i className={`fas fa-chevron-down text-xs transition-transform ${studentOpen ? "rotate-180" : ""}`} />
                            </button>
                            {studentOpen && (
                                <div className="pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                    <Link href="/student-verification" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">Student Verification</Link>
                                    <Link href="/certificate-verification" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">Certificate Verification</Link>
                                    <Link href="/marksheet-verification" onClick={closeMenu} className="text-sm text-slate-400 hover:text-brand-orange">Marksheet Verification</Link>
                                </div>
                            )}
                        </div>

                        <Link href="/gallery" onClick={closeMenu} className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800">Gallery</Link>
                        <Link href="/bank-details" onClick={closeMenu} className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800">Bank Account</Link>
                        <Link href="/contact" onClick={closeMenu} className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800">Contact</Link>
                        <Link href="/my-center/login" onClick={closeMenu} className="bg-brand-orange hover:bg-brand-orangeHover text-white text-center font-semibold font-heading uppercase text-xs tracking-wider py-3 rounded-full mt-4">
                            Centre Login
                        </Link>
                    </nav>
                </div>
            )}
        </>
    );
};

export default PublicMobileNav;
