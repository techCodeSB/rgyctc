import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import aboutModel from '@/models/about';
import bannerModel from '@/models/banner';
import dbConnect from '@/lib/connection';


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
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                        {/* <!-- Staff 1 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550233229128803.jpg" alt="Gorachand Maity" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Gorachand Maity</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Director</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Providing the long-term vision, leadership, and resources to build computer literacy in our youth.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 2 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550232847326365.jpg" alt="Sisir Maity" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Sisir Maity</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Accountant & Admin</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Managing database verifications, center admissions logs, financial logs, and registrations.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 3 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550233073238538.jpg" alt="Ananda Das" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Ananda Das</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Teacher</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Teaching operational databases, HTML basics, visual design suites, and practical lab projects.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 4 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1552733634293634.jpeg" alt="Kamalendu Bera" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Kamalendu Bera</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Tally & Accounting Teacher</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Managing financial accounting training, bookkeeping, and visual tax filing workflows.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 5 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1552734078166016.jpg" alt="Asim Acharjya" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Asim Acharjya</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Associate Teacher</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Assisting in software applications, typing speeds, and student lab training schedules.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 6 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1557403482227927.jpg" alt="Rabindra Singha" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Rabindra Singha</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Associate Teacher</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Guiding students in digital media, graphic designing, and multimedia modules.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 7 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1618913487192248.jpg" alt="Rivu Das" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Rivu Das</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Support Staff</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Managing hardware logs, desk queries, and database entry records.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Staff 8 --> */}
                        <div className="bg-[#f8fafc] rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-white shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1621835186923754.jpeg" alt="Aditi Patra" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Aditi Patra</h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Office Coordinator</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed font-sans">
                                Supporting student documentation, library operations, and batch scheduling updates.
                            </p>
                            <div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-200/60">
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default AboutUs