import dbConnect from '@/lib/connection';
import siteSettingModel from '@/models/siteSetting';
import courseCategoryModel from '@/models/courseCategory';
import React from 'react'
import Link from 'next/link';
import PublicMobileNav from '@/components/PublicMobileNav';


const getData = async () => {
    try {
        await dbConnect()

        const data = await siteSettingModel.findOne({});
        const categories = await courseCategoryModel.find({ status: true })
            .select('_id categoryName')
            .lean();
        const courseCategories = categories.map(({ _id, categoryName }) => ({
            _id: _id.toString(),
            categoryName,
        }));

        return { data, courseCategories };
    } catch (err) {
        return null
    }
}

const Header = async () => {
    const { data, courseCategories } = await getData();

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
            <header className="w-full bg-brand-footerBg shadow-md top-0 z-50 relative">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between md:justify-center">
                    {/* <!-- Desktop Menu --> */}
                    <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        <Link href="/" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Home</Link>
                        <Link href="/about-us" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">About Us</Link>

                        {/* <!-- Courses Dropdown --> */}
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Courses</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                {
                                    courseCategories?.map((c, _) => {
                                        return (
                                            <Link
                                                key={c._id}
                                                href={`/course/${c._id}`}
                                                className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">
                                                {c.categoryName}
                                            </Link>

                                        )
                                    })
                                }
                            </div>
                        </div>

                        {/* <!-- Centers Dropdown --> */}

                        <Link href="/centers" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Centers</Link>

                        {/* <!-- Student Zone Dropdown --> */}
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Student Zone</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <Link href="/student-verification" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Student Verification</Link>
                                <Link href="/certificate-verification" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Certificate Verification</Link>
                                <Link href="/marksheet-verification" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Marksheet Verification</Link>
                            </div>
                        </div>
                        <Link href="/gallery" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Gallery</Link>
                        <Link href="/bank-details" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Bank Account</Link>
                        <div className="relative group">
                            <button className="dropdown-parent nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors flex items-center space-x-1 py-2 focus:outline-none">
                                <span>Licence</span>
                                <i className="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
                            </button>
                            <div className="absolute left-0 mt-0 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 py-2">
                                <Link href="/center-request" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">New Center</Link>
                                <Link href="/center-franchise" className="submenu-link block px-4 py-2 text-xs text-slate-300 hover:text-brand-orange hover:bg-slate-800/50 transition-colors">Franchise Enquiry</Link>
                            </div>
                        </div>
                        <Link href="/contact" className="nav-link text-brand-lightBg font-medium hover:text-brand-orange transition-colors">Contact</Link>

                        <Link href="/my-center/login" className='center__login__btn'>CENTRE LOGIN</Link>
                    </nav>

                    {/* <!-- Mobile Menu Toggle Button --> */}
                    <PublicMobileNav courseCategories={courseCategories ?? []} />
                </div>
            </header>
        </>
    )
}

export default Header
