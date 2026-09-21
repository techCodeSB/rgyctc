import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'
import bankModel from '@/models/bank';
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';
import QRCode from "qrcode";


const getData = async () => {
    try {
        await dbConnect()
        const data = await bankModel.findOne({})
        const banner = await bannerModel.findOne({ page: "Bank Account" });

        return { data, banner };
    } catch (err) {
        return null
    }
}

const BankDetails = async () => {
    const { data, banner } = await getData();
    let upiImg = null;

    if (data.upiId) {
        const upiLink = `upi://pay?pa=${data.upiId}&pn=${data.holderName}&am=${0}&cu=INR`;
        upiImg = await QRCode.toDataURL(upiLink);
    }


    return (
        <>
            <Header />

            {/* <!-- 2. Page Hero Banner --> */}
            {
                banner?.bannerTitle && (
                    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                        {banner.bannerImg[0] && (
                            <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                                <img src={banner.bannerImg[0]} alt="About Banner"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}
                        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold font-heading">{banner?.bannerTitle}</h1>
                            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                                {banner?.bannerSubtitle}
                            </p>
                        </div>
                    </section>
                )
            }

            {/* <!-- 3. Account Details Section --> */}
            <section className="py-20 bg-brand-lightBg">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

                        {/* <!-- Col 1: Account details invoice list --> */}
                        <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-lg lg:col-span-7 flex flex-col justify-between">
                            <div className="space-y-6">
                                <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                                    <div className="w-10 h-10 bg-brand-teal/15 text-brand-teal rounded-lg flex items-center justify-center text-lg shadow-sm">
                                        <i className="fas fa-university"></i>
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-brand-dark font-heading">Direct Wire Transfer Coordinates</h2>
                                        <p className="text-xs text-slate-400 font-semibold">Official Trust Clearing Account</p>
                                    </div>
                                </div>

                                <div className="space-y-4 text-sm">
                                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Bank Name</span>
                                        <span className="font-bold text-slate-700">{data?.bankName}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Account Number</span>
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-slate-700 font-mono tracking-wide" id="acc-num">{data?.accNumber}</span>
                                            <button className="text-brand-orange hover:text-brand-orangeHover focus:outline-none" title="Copy Number">
                                                <i className="far fa-copy text-xs"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">IFSC Code</span>
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-slate-700 font-mono tracking-wide" id="ifsc-code">{data?.ifscCode}</span>
                                            <button className="text-brand-orange hover:text-brand-orangeHover focus:outline-none" title="Copy Code">
                                                <i className="far fa-copy text-xs"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-2.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Bank Branch</span>
                                        <span className="font-bold text-slate-700">{data?.bankBranch}</span>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Trust check alert --> */}
                            <div className="mt-8 bg-amber-50/50 border border-amber-250 p-4 rounded-xl flex items-start space-x-2.5">
                                <i className="fas fa-exclamation-triangle text-brand-orange text-sm mt-0.5"></i>
                                <p className="text-[11px] text-slate-500 leading-normal">
                                    Please verify the spelling of the Beneficiary name before transferring funds. Always request a receipt confirmation from your franchise coordinator or local learning center support desk after transaction execution.
                                </p>
                            </div>
                        </div>

                        {/* <!-- Col 2: QR Payment --> */}
                        {
                            upiImg && (
                                <div className="bg-slate-900 rounded-3xl p-8 md:p-10 shadow-lg text-white lg:col-span-5 flex flex-col justify-between items-center text-center space-y-6">
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold font-heading text-brand-orange">Scan To Pay</h3>
                                        <p className="text-xs text-slate-450">Supports all standard UPI, credit card, and mobile banking applications</p>
                                    </div>

                                    {/* <!-- Premium QR Scanner target mockup --> */}
                                    <div className="relative w-56 h-56 bg-slate-850 border-2 border-slate-700/60 p-5 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden select-none">
                                        {/* <!-- Corner target brackets --> */}
                                        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-brand-orange"></div>
                                        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-brand-orange"></div>
                                        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-brand-orange"></div>
                                        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-brand-orange"></div>

                                        <img src={upiImg} />

                                    </div>

                                    {/* <!-- Payment badges --> */}
                                    <div className="flex items-center justify-center space-x-4 text-2xl text-slate-500 pt-2">
                                        <i className="fab fa-cc-visa" title="Visa"></i>
                                        <i className="fab fa-cc-mastercard" title="Mastercard"></i>
                                        <i className="fab fa-cc-apple-pay" title="Apple Pay"></i>
                                        <i className="fab fa-google-pay" title="Google Pay"></i>
                                    </div>

                                    <span className="text-[10px] text-slate-450 uppercase tracking-widest font-semibold">Authorized Gateway Secure</span>
                                </div>
                            )
                        }

                    </div>
                </div>
            </section>

            <Footer />

        </>
    )
}

export default BankDetails