"use client"
import React, { useEffect, useState } from 'react'

const Footer = () => {
    const [loading, setLoading] = useState(false)
    const [footerData, setFooterData] = useState(null);
    const [contactData, setContactData] = useState(null);


    // Get Site Setting for Footer Data;
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/site-setting";
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setFooterData(res.data)

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])

    // Get Site Contact Data;
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/contact";
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setContactData(res.data)

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])


   

    return (
        <footer className="bg-brand-footerBg text-slate-400 pt-16 pb-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
                {/* <!-- Col 1: Logo & Info --> */}
                <div className="md:col-span-5 space-y-6">
                    <a href="/" className="flex items-center space-x-3 text-white">
                        <div className="bg-brand-orange text-white p-2 rounded-lg flex items-center justify-center w-10 h-10 shadow-md">
                            <i className="fas fa-graduation-cap text-lg"></i>
                        </div>
                        <div className="leading-none">
                            <span className="text-xl font-bold font-heading tracking-wide uppercase">{footerData?.footerTitle}</span>
                            <span className="block text-[10px] text-slate-300 uppercase tracking-widest mt-0.5">{footerData?.footerSubtitle}</span>
                        </div>
                    </a>
                    <p className="text-sm leading-relaxed max-w-sm">{footerData?.footerDesc} </p>

                    {/* <!-- Social links --> */}
                    <div className="flex items-center space-x-4 pt-2">
                        {footerData?.fbUrl && <a href={footerData?.fbUrl} className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook text-lg"></i></a>}

                        {footerData?.twitterUrl && <a href={footerData?.twitterUrl} className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter text-lg"></i></a>}

                        {footerData?.youtubeUrl && <a href={footerData?.youtubeUrl} className="hover:text-brand-orange transition-colors"><i className="fab fa-youtube text-lg"></i></a>}
                    </div>
                </div>

                {/* <!-- Col 2: Quick Links --> */}
                <div className="md:col-span-4 space-y-4">
                    <h3 className="text-white font-bold font-heading text-lg">Quick Links</h3>
                    <ul className="grid grid-cols-1 gap-2 text-sm">
                        <li><a href="/course/6ab1594e5c84385d0573905e" className="hover:text-white transition-colors">Computer Courses</a></li>
                        <li><a href="/course/6ab1594e5c84385d0573905f" className="hover:text-white transition-colors">Short Term Courses</a></li>
                        <li><a href="/course/6ab1594e5c84385d05739061" className="hover:text-white transition-colors">Vocational Courses</a></li>
                        <li><a href="/student-verification" className="hover:text-white transition-colors">Student Verification</a></li>
                        <li><a href="/marksheet-verification" className="hover:text-white transition-colors">Marksheet Verification</a></li>
                        <li><a href="/certificate-verification" className="hover:text-white transition-colors">Certificate Verification</a></li>
                    </ul>
                </div>

                {/* <!-- Col 3: Contact Info --> */}
                <div className="md:col-span-3 space-y-4">
                    <h3 className="text-white font-bold font-heading text-lg">Contact Info</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start space-x-3">
                            <i className="fas fa-map-marker-alt text-brand-orange mt-1"></i>
                            <span>{contactData?.address}</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <i className="fas fa-phone text-brand-orange"></i>
                            <span>{contactData?.phone}</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <i className="fas fa-envelope text-brand-orange"></i>
                            <span>{contactData?.email}</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* <!-- Copyright --> */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
                <p>Copyright &copy; {new Date().getFullYear()} RGYCTC</p>
                <p>Develop by BISHAI</p>
            </div>
        </footer>
    )
}

export default Footer;