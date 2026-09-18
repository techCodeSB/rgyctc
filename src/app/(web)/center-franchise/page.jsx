import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import CenterFranchiseForm from '@/components/CenterFranchiseForm';
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';


const getData = async () => {
    try {
        await dbConnect()
        const banner = await bannerModel.findOne({ page: "Center Franchise" });

        return { banner };
    } catch (err) {
        return null
    }
}


const CenterFranchise = async () => {
    const { banner } = await getData();



    return (
        <>
            <Header />

            {/* <!-- 2. Page Hero Banner --> */}
            {
                banner?.bannerTitle && (
                    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                            <img src={banner.bannerImg[0]} alt="About Banner"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold font-heading">{banner?.bannerTitle}</h1>
                            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                                {banner?.bannerSubtitle}
                            </p>
                        </div>
                    </section>
                )
            }



            {/* FORM Section */}
            <section className='my-10 bg-white w-full flex items-center justify-center'>
                <div className='bg-gray-50 shadow-lg rounded p-5 text-gray-800 w-[90%] md:w-[60%] border border-gray-200'>
                    <h1 className='text-center text-xl font-bold'>Franchise Enquiry Form</h1>
                    <CenterFranchiseForm />
                </div>
            </section>

            <Footer />
        </>
    )
}

export default CenterFranchise;