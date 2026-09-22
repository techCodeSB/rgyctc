import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react'
import galleryModel from '@/models/gallery';
import dbConnect from '@/lib/connection';
import bannerModel from '@/models/banner';
import courseModel from '@/models/course'





const getData = async ({ categoryId }) => {
    try {
        await dbConnect()
        const data = await courseModel.find({ category: categoryId, status: true })
        const banner = await bannerModel.findOne({ page: "Course", courseCategory: categoryId });

        return { data, banner };
    } catch (err) {
        return null
    }
}

const Course = async ({ params }) => {
    const { id } = await params; //categoryId
    const { data, banner } = await getData({ categoryId: id });

    return (
        <>
            <Header />

            {/* <!-- 2. Page Hero Banner --> */}
            {
                banner?.bannerTitle && (
                    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                        {
                            banner.bannerImg[0] && (
                                <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                                    <img src={banner.bannerImg[0]} alt="About Banner"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )
                        }

                        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold font-heading">{banner?.bannerTitle}</h1>
                            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                                {banner?.bannerSubtitle}
                            </p>
                        </div>
                    </section>
                )
            }

            {/* <!-- 3. Courses Grid Section --> */}
            {
                data.length > 0 ? (
                    <section className="py-20 bg-brand-lightBg">
                        <div className="max-w-7xl mx-auto px-6 lg:px-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                                {
                                    data?.map((course, _) => {
                                        return (
                                            <div key={course._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                                                <div className="space-y-6">
                                                    <div className="flex items-center justify-end">
                                                        <span className="text-slate-400 font-bold text-xs"><i className="far fa-clock mr-1"></i>Duration: {course.duration}</span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <h3 className="text-xl font-bold text-brand-dark font-heading">{course.courseName}</h3>

                                                        <span className=" text-brand-teal text-xs font-bold uppercase tracking-wider py-1">Eligiblity: {course.eligiblity}</span>
                                                        <div className="text-slate-800 text-sm leading-relaxed mt-4 flex flex-col gap-2"
                                                            dangerouslySetInnerHTML={{ __html: course.details }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </section>
                ) : (
                    <div className='text-center p-4 rounded bg-white shadow text-black m-18 flex justify-center'>
                        <img src={"/No-Data.svg"} alt="" className="h-112.5 my-20" />
                    </div>
                )
            }


            <Footer />

        </>
    )
}

export default Course;