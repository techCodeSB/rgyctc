import dbConnect from '@/lib/connection';
import siteSettingModel from '@/models/siteSetting';
import React from 'react'


const getData = async () => {
    try {
        await dbConnect()
        const data = await siteSettingModel.findOne({})
        return data;
    } catch (err) {
        return null
    }
}

const Header = async () => {
    const data = await getData();

    return (
        <>
            {/* <!-- Top Brand Header Banner --> */}
            <div className="w-full bg-[#0ea582] text-white py-4 px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between border-b border-teal-700/30 gap-4">
                {/* <!-- Left Logo --> */}
                <div className="flex items-center space-x-3">
                    <img src={data?.siteLogo} alt="rgyctc-logo" />
                </div>

                {/* <!-- Center Brand Info --> */}
                <div className="text-center grow space-y-1">
                    <h1 className="text-xl md:text-3xl font-extrabold uppercase font-heading tracking-wide text-white drop-shadow-sm leading-none">
                        {data?.headerTitle}
                    </h1>
                    <p className="text-[10px] md:text-xs tracking-wider text-teal-100 font-medium font-sans uppercase">
                        {data?.headerSubtitle}
                    </p>
                    <span className="inline-block bg-[#854d0e] border border-yellow-600/30 text-white font-bold text-[9px] uppercase tracking-wider px-3.5 py-1 rounded mt-1 shadow-sm leading-none">
                        {data?.isoText}
                    </span>
                </div>

                {/* <!-- Right ISO Badge --> */}
                <div className="flex items-center space-x-2">
                    <img src={data?.isoLogo} alt="rgyctc-iso-logo" />
                </div>
            </div>

            {/* <!-- Scrolling Affiliations Marquee --> */}
            <div className="w-full bg-white border-b border-slate-200 flex items-stretch text-xs select-none">
                <div className="bg-[#0284c7] text-white font-extrabold font-heading px-6 py-2.5 uppercase tracking-wider flex items-center justify-center shrink-0">
                    Affiliations
                </div>
                <div className="grow bg-slate-50 text-slate-700 font-semibold py-2.5 overflow-hidden flex items-center">
                    <marquee scrollamount="4" className="w-full flex items-center font-extrabold text-black">
                        {data?.affiliationText}
                    </marquee>
                </div>
            </div>


            {/* <!-- 1. Header (Navbar) --> */}
            <header className="w-full bg-brand-footerBg shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between md:justify-center">
                    {/* <!-- Desktop Menu --> */}
                    <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        <a href="/" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Home</a>
                        <a href="/about-us" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">About Us</a>

                        {/* <!-- Courses Dropdown --> */}
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Courses</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <a href="computer-courses.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Computer Courses</a>
                                <a href="short-term-courses.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Short Term Courses</a>
                                <a href="government-projects.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Government Projects</a>
                                <a href="vocational-courses.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Vocational Courses</a>
                                <a href="university-courses.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">University & 10/12th Courses</a>
                            </div>
                        </div>

                        {/* <!-- Centers Dropdown --> */}
                        
                        <a href="/centers" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Centers</a>
                        {/* <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Centers</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <a href="new-center.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">New Center</a>
                                <a href="franchise-enquiry.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Franchise Enquiry</a>
                                <a href="student-enquiry.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Student Enquiry</a>
                            </div>
                        </div> */}

                        {/* <!-- Student Zone Dropdown --> */}
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Student Zone</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <a href="student-verification.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Student Verification</a>
                                <a href="certificate-verification.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Certificate Verification</a>
                                <a href="marksheet-verification.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Marksheet Verification</a>
                                <a href="library.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Library</a>
                                <a href="online-examinations.html" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Online Examinations</a>
                            </div>
                        </div>
                        <a href="/gallery" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Gallery</a>
                        <a href="/bank-details" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Bank Account</a>
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Licence</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <a href="/center-request" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">New Center</a>
                                <a href="/center-franchise" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Franchise Enquiry</a>
                            </div>
                        </div>
                        <a href="/contact" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Contact</a>
                    
                        <a href="/center/login"  className='center__login__btn'>CENTRE LOGIN</a>
                    </nav>



                    {/* <!-- Mobile Menu Toggle Button --> */}
                    <button id="mobile-menu-btn" className="md:hidden text-white ml-auto hover:text-brand-orange focus:outline-none transition-colors" aria-label="Toggle mobile menu">
                        <i className="fas fa-bars text-2xl"></i>
                    </button>
                </div>

                {/* <!-- Mobile Menu Panel --> */}
                <div id="mobile-menu" className="hidden md:hidden bg-slate-900 border-t border-slate-800 absolute top-full left-0 w-full shadow-xl animate-fadeIn">
                    <nav className="px-6 py-4 flex flex-col space-y-4 max-h-[80vh] overflow-y-auto">
                        <a href="index.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Home</a>
                        <a href="about.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">About Us</a>

                        {/* <!-- Courses Mobile Accordion --> */}
                        <div className="border-b border-slate-800 py-1">
                            <button className="mobile-dropdown-btn w-full text-left text-brand-lightBg font-medium hover:text-brand-orange flex items-center justify-between transition-colors focus:outline-none">
                                <span>Courses</span>
                                <i className="fas fa-chevron-down text-xs transition-transform duration-200"></i>
                            </button>
                            <div className="mobile-dropdown-content pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                <a href="computer-courses.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Computer Courses</a>
                                <a href="short-term-courses.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Short Term Courses</a>
                                <a href="government-projects.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Government Projects</a>
                                <a href="vocational-courses.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Vocational Courses</a>
                                <a href="university-courses.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">University & 10/12th Courses</a>
                            </div>
                        </div>

                        {/* <!-- Centers Mobile Accordion --> */}
                        <div className="border-b border-slate-800 py-1">
                            <button className="mobile-dropdown-btn w-full text-left text-brand-lightBg font-medium hover:text-brand-orange flex items-center justify-between transition-colors focus:outline-none">
                                <span>Centers</span>
                                <i className="fas fa-chevron-down text-xs transition-transform duration-200"></i>
                            </button>
                            <div className="mobile-dropdown-content pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                <a href="new-center.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">New Center</a>
                                <a href="franchise-enquiry.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Franchise Enquiry</a>
                                <a href="student-enquiry.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Student Enquiry</a>
                            </div>
                        </div>

                        {/* <!-- Student Zone Mobile Accordion --> */}
                        <div className="border-b border-slate-800 py-1">
                            <button className="mobile-dropdown-btn w-full text-left text-brand-lightBg font-medium hover:text-brand-orange flex items-center justify-between transition-colors focus:outline-none">
                                <span>Student Zone</span>
                                <i className="fas fa-chevron-down text-xs transition-transform duration-200"></i>
                            </button>
                            <div className="mobile-dropdown-content pl-4 pt-2 pb-1 flex flex-col space-y-2">
                                <a href="student-verification.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Student Verification</a>
                                <a href="certificate-verification.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Certificate Verification</a>
                                <a href="marksheet-verification.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Marksheet Verification</a>
                                <a href="library.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Library</a>
                                <a href="online-examinations.html" className="text-sm text-slate-400 hover:text-brand-orange transition-colors">Online Examinations</a>
                            </div>
                        </div>

                        <a href="licence.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Licence</a>
                        <a href="placement.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Placement</a>
                        <a href="gallery.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Gallery</a>
                        <a href="contact.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Contact</a>
                        <a href="bank-account.html" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange py-1 border-b border-slate-800 transition-colors">Bank Account</a>

                        <a href="all-courses.html" className="bg-brand-orange hover:bg-brand-orangeHover text-white text-center font-semibold font-heading uppercase text-xs tracking-wider py-3 rounded-full transition-all mt-4">
                            Start Learning
                        </a>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Header