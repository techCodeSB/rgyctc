import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import dbConnect from '@/lib/connection'
import contactModel from '@/models/contact'
import bannerModel from '@/models/banner';
import React from 'react'


const getData = async () => {
    try {
        await dbConnect()
        const data = await contactModel.findOne({});
        const banner = await bannerModel.findOne({ page: "Contact" });


        return { data, banner };
    } catch (err) {
        return null
    }
}

const Contact = async () => {
    const { data, banner } = await getData();



    return (
        <>
            <Header />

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

            {/* <!-- 3. Contact Form & Info Grid --> */}
            <section className="py-20 bg-brand-lightBg">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* <!-- Left Info Column --> */}
                    <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold font-heading text-brand-dark">{data?.sectionTitle}</h2>
                            <p className="text-slate-500 text-sm md:text-base">
                                {data?.sectionDesc}
                            </p>
                            <ul className="space-y-4 text-sm md:text-base">
                                <li className="flex items-start space-x-4">
                                    <div className="bg-brand-orange/15 text-brand-orange p-3 rounded-xl">
                                        <i className="fas fa-map-marker-alt"></i>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="block font-bold text-brand-dark">Address</span>
                                        <span className="text-slate-500">
                                            {data?.address}
                                        </span>
                                    </div>
                                </li>
                                <li className="flex items-start space-x-4">
                                    <div className="bg-brand-orange/15 text-brand-orange p-3 rounded-xl">
                                        <i className="fas fa-phone"></i>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="block font-bold text-brand-dark">Phone</span>
                                        <span className="text-slate-500">{data?.phone}</span>
                                    </div>
                                </li>
                                <li className="flex items-start space-x-4">
                                    <div className="bg-brand-orange/15 text-brand-orange p-3 rounded-xl">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div className="space-y-0.5">
                                        <span className="block font-bold text-brand-dark">Email</span>
                                        <span className="text-slate-500">{data?.email}</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* <!-- Google Map Embed --> */}
                        {
                            data?.mapUrl && (
                                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64">
                                    <iframe src={data?.mapUrl} className="w-full h-full border-0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                                </div>
                            )
                        }

                    </div>

                    {/* <!-- Right Form Column --> */}
                    <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold font-heading text-brand-dark">Have Questions?</h2>
                            <p className="text-slate-500 text-sm">Send us a message and our support team will reply within 24 hours.</p>
                        </div>

                        {/* <!-- Status container for success alert --> */}
                        <div id="form-status"></div>

                        {/* <!-- Form --> */}
                        <ContactForm />
                    </div>
                </div>
            </section>
            <Footer />

        </>
    )
}

export default Contact