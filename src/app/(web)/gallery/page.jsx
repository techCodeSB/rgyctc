import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Script from 'next/script';
import React from 'react'
import galleryModel from '@/models/gallery';
import dbConnect from '@/lib/connection';
import MyGallery from '../../../components/gallery'





const getData = async () => {
    try {
        await dbConnect()
        const data = await galleryModel.find({ type: "gallery", status: true })
        return data;
    } catch (err) {
        return null
    }
}

const Gallery = async () => {
    const images = await getData();

    return (
        <>
            <Header />

            {/* <!-- 2. Page Hero Banner --> */}
            <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920" alt="Gallery Banner" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading">Our Gallery</h1>
                    <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                        Take a visual tour through our interactive classrooms, digital webinars, campus life, and student accomplishments.
                    </p>
                </div>
            </section>

            {
                images.length > 0 ? (
                    <MyGallery imgs={images} />
                ) : (
                    <img src={"/No-Data.svg"} alt="" className="h-112.5 my-20"/>
                )
            }

            <Footer />

        </>
    )
}

export default Gallery;