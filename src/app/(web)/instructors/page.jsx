import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'

import instructorModel from '@/models/instructors';
import dbConnect from '@/lib/connection';
import bannerModel from '@/models/banner';
import HeroBanner from '@/components/HeroBanner';


const getData = async () => {
    try {
        await dbConnect()
        const data = await instructorModel.find({})
        const banner = await bannerModel.findOne({ page: "Faculty" });

        return { data, banner };
    } catch (err) {
        return null
    }
}


const Instructors = async () => {
    const { data, banner } = await getData();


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

            {/* <!-- 3. Instructors Grid --> */}
            <section class="py-20 bg-brand-lightBg">
                <div class="max-w-7xl mx-auto px-6 lg:px-8">
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                        {
                            data?.map((data, _) => {
                                return <div key={data._id} className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                                    <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                        <img src={data.image} alt={data.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">{data.name}</h3>
                                        {
                                            data.designation === "other" ? (
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">{data.customDesignation}</span>
                                            ) : (
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">{data.designation}</span>
                                            )
                                        }
                                    </div>
                                    <p className="text-slate-500 text-xs leading-relaxed font-sans">{data.description}</p>

                                    {
                                        (data.fb || data.twitter || data.linkedIn) && (
                                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                                {data.fb && (
                                                    <a href={data.fb} className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                                )}
                                                {data.twitter && (
                                                    <a href={data.twitter} className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                                )}
                                                {data.linkedIn && (
                                                    <a href={data.linkedIn} className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                                                )}
                                            </div>
                                        )
                                    }
                                </div>
                            })
                        }

                    </div>
                </div>
            </section>

            <Footer />

        </>
    )
}

export default Instructors