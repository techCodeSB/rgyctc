import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'

import instructorModel from '@/models/instructors';
import dbConnect from '@/lib/connection';
import bannerModel from '@/models/banner';


const getData = async () => {
    try {
        await dbConnect()
        const data = await instructorModel.find({isFeatured: "yes"})
        const banner = await bannerModel.findOne({ page: "Gallery" });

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

            {/* <!-- 2. Page Hero Banner --> */}
            {
                banner?.bannerTitle && (
                    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                            <img src={banner.bannerImg[0]} alt="instructor Banner"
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

            {/* <!-- 3. Instructors Grid --> */}
            <section class="py-20 bg-brand-lightBg">
                <div class="max-w-7xl mx-auto px-6 lg:px-8">
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                        {/* <!-- Instructor 1 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550233229128803.jpg" alt="Gorachand Maity" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Gorachand Maity</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Director</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Leading RGYCTC towards academic excellence and providing vision for youth empowerment.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 2 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550232847326365.jpg" alt="Sisir Maity" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Sisir Maity</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Accountant</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Managing financial transparency, student registrations, and administrative accounts.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 3 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1550233073238538.jpg" alt="Ananda Das" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Ananda Das</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Teacher</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Specializing in foundational computing classes, office suites, and database applications.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 4 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1552733634293634.jpeg" alt="Kamalendu Bera" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Kamalendu Bera</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Teacher</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Delivering practical guidelines in financial accounting tools, taxation, and Tally Prime.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 5 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1552734078166016.jpg" alt="Asim Acharjya" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Asim Acharjya</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Associate Teacher</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Assisting in software applications, typing speeds, and student lab training schedules.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 6 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1553255866246883.jpg" alt="Sontosh Sau" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Sontosh Sau</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Staff</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Supporting daily center maintenance, system operations, and lab coordination services.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 7 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1557403482227927.jpg" alt="Rabindra Singha" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Rabindra Singha</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Associate Teacher</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Guiding students in digital media, graphic designing, and multimedia modules.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>

                        {/* <!-- Instructor 8 --> */}
                        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
                            <div class="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
                                <img src="https://rgyctc.org/assets/images/teachers/thumb/1618913487192248.jpg" alt="Rivu Das" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div class="space-y-1">
                                <h3 class="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Rivu Das</h3>
                                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Staff</span>
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed">
                                Managing hardware logs, desk queries, and database entry records.
                            </p>
                            <div class="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="hover:text-brand-orange transition-colors"><i class="fab fa-linkedin"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

        </>
    )
}

export default Instructors