import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Script from 'next/script';
import React from 'react'
import galleryModel from '@/models/gallery';
import dbConnect from '@/lib/connection';
import bannerModel from '@/models/banner';
import MyGallery from '../../../components/gallery'





const getData = async () => {
    try {
        await dbConnect()
        const images = await galleryModel.find({ type: "gallery", status: true });
        const banner = await bannerModel.findOne({ page: "Gallery" });

        return { images, banner };
    } catch (err) {
        return null
    }
}

const Gallery = async () => {
    const { images, banner } = await getData();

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

            {
                images?.length > 0 ? (
                    <MyGallery imgs={images} />
                ) : (
                    <img src={"/No-Data.svg"} alt="" className="h-112.5 my-20" />
                )
            }

            <Footer />

        </>
    )
}

export default Gallery;