import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';
import HeroBanner from '@/components/HeroBanner';
import CenterList from '@/components/CenterList';



const getData = async () => {
    try {
        await dbConnect()
        const banner = await bannerModel.findOne({ page: "Center" });

        return { banner };
    } catch (err) {
        return null
    }
}

const Centers = async () => {
    const { banner } = await getData();


    return (
        <>
            <Header />

            {
                banner?.bannerTitle && (
                    <HeroBanner
                        bannerImg={banner.bannerImg[0]}
                        bannerTitle={banner?.bannerTitle}
                        bannerSubtitle={banner?.bannerSubtitle}
                    />
                )
            }

            {/* <!-- 3. Account Details Section --> */}
            <CenterList/>

            <Footer />
        </>
    )
}

export default Centers