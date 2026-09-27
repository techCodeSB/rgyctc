import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import CenterFranchiseForm from '@/components/CenterFranchiseForm';
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';
import HeroBanner from '@/components/HeroBanner';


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

            {banner?.bannerTitle && (
                <HeroBanner
                    bannerImg={banner.bannerImg[0]}
                    bannerTitle={banner?.bannerTitle}
                    bannerSubtitle={banner?.bannerSubtitle}
                />
            )}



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