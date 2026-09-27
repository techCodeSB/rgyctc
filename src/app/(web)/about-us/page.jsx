import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import aboutModel from '@/models/about';
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';
import FeatureTeachersGrid from '@/components/FeatureTeachersGrid';
import HeroBanner from '@/components/HeroBanner';

const getData = async () => {
    try {
        await dbConnect();

        const aboutData = await aboutModel.findOne({});
        const banner = await bannerModel.findOne({ page: "About" });

        return { aboutData, banner };
    } catch (err) {
        return null
    }
}


const AboutUs = async () => {
    const { aboutData, banner } = await getData();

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

            {/* <!-- 3. Our Story Section --> */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block">Our Story</span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-dark">{aboutData.aboutTitle}</h2>
                        <p className="text-slate-500 leading-relaxed text-sm">
                            {aboutData.aboutDescription.split("\n\n")[0]}
                        </p>
                        <p className="text-slate-500 leading-relaxed text-sm">
                            {aboutData.aboutDescription.split("\n\n")[1]}
                        </p>
                    </div>
                    <div>
                        <img src={aboutData.aboutImage} alt="RGYCTC Campus" className="rounded-2xl shadow-lg border border-slate-100 object-cover w-full h-80" />
                    </div>
                </div>
            </section>

            {/* <!-- 4. Our History Section --> */}
            <section id="history-section" className="py-20 bg-brand-lightBg">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
                    {/* <!-- Section Header --> */}
                    <div className="text-center space-y-3 max-w-xl mx-auto">
                        <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block"><i className="fas fa-history mr-1.5"></i> Chronology of Growth</span>
                        <h2 className="text-3xl font-bold font-heading text-brand-dark">{aboutData.historyTitle}</h2>
                        <p className="text-slate-500 text-sm">
                            {aboutData.historyDescription}
                        </p>
                    </div>

                    {/* <!-- Timeline --> */}
                    <div className="relative border-l-2 border-slate-200 max-w-3xl mx-auto pl-8 space-y-10">
                        {
                            aboutData.historyData?.map((d, _) => {
                                return (
                                    <div className="relative group" key={d._id}>
                                        {/* <!-- Dot --> */}
                                        <div className="absolute -left-10.25 top-1 bg-brand-orange text-white w-6 h-6 rounded-full flex items-center justify-center border-4 border-white shadow-sm group-hover:scale-110 transition-transform">
                                            <i className="fas fa-seedling text-[8px]"></i>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-xs font-bold text-brand-orange uppercase">{d.year}</span>
                                            <h4 className="font-bold text-lg text-brand-dark">
                                                {d.title}
                                            </h4>
                                            <p className="text-slate-500 text-sm leading-relaxed font-sans">
                                                {d.description}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>

            {/* <!-- 5. Mission & Vision Section --> */}
            <section id="mission-vision-section" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* <!-- Mission Card --> */}
                        <div className="bg-brand-lightBg p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 space-y-6 hover:shadow-md transition-shadow relative overflow-hidden group">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-brand-orange/5 rounded-full translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform"></div>
                            <div className="bg-brand-orange text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md">
                                <i className="fas fa-bullseye"></i>
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-2xl font-bold font-heading text-brand-dark">{aboutData.missionTitle}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed font-sans">
                                    {aboutData.missionDescription}
                                </p>
                            </div>
                        </div>

                        {/* <!-- Vision Card --> */}
                        <div className="bg-brand-teal/5 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 space-y-6 hover:shadow-md transition-shadow relative overflow-hidden group">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-brand-teal/5 rounded-full translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform"></div>
                            <div className="bg-brand-teal text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md">
                                <i className="fas fa-eye"></i>
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-2xl font-bold font-heading text-brand-dark">{aboutData.visionTitle}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed font-sans">
                                    {aboutData.visionDescription}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- 6. Core Values Section --> */}
            <section className="py-20 bg-brand-lightBg">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-12">
                    <div className="space-y-4 max-w-xl mx-auto">
                        <span className="text-xs font-bold text-brand-orange uppercase tracking-widest block">Core Principles</span>
                        <h2 className="text-3xl font-bold font-heading text-brand-dark">{aboutData.principleTitle}</h2>
                        <p className="text-slate-500 text-sm">
                            {aboutData.principleDescription}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {
                            aboutData.principleData?.map((p, i) => {
                                return (
                                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow space-y-4" key={p._id}>
                                        <div className="bg-brand-orange/10 text-brand-orange w-12 h-12 rounded-xl flex items-center justify-center mx-auto text-xl">
                                            {i === 0 && <i className="fas fa-book-open"></i>}
                                            {i === 1 && <i className="fas fa-tools"></i>}
                                            {i === 2 && <i className="fas fa-award"></i>}
                                        </div>
                                        <h3 className="text-lg font-bold font-heading text-brand-dark">{p.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            {p.description}
                                        </p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>

            {/* <!-- 7. Our Experienced Staffs Section --> */}
            <section id="staffs-section" className="py-20 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
                    {/* <!-- Header --> */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-3 max-w-xl">
                            <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block"><i className="fas fa-users-cog mr-1.5"></i> Management & Faculty</span>
                            <h2 className="text-3xl font-bold font-heading text-brand-dark">{aboutData.mangmentTitle}</h2>
                            <p className="text-slate-500 text-sm">
                                {aboutData.managmentDescription}
                            </p>
                        </div>
                        <div>
                            <a href="/instructors" className="bg-brand-teal hover:bg-brand-tealHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-6 py-3.5 rounded-full transition-all inline-block shadow-md">
                                View Full Team
                            </a>
                        </div>
                    </div>

                    {/* <!-- Staff Grid --> */}
                    <FeatureTeachersGrid />
                </div>
            </section>

            <Footer />
        </>
    )
}

export default AboutUs