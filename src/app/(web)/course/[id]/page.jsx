import Footer from '@/components/Footer';
import Header from '@/components/Header';
import React from 'react'
import galleryModel from '@/models/gallery';
import dbConnect from '@/lib/connection';
import bannerModel from '@/models/banner';
import courseModel from '@/models/course'
import HeroBanner from '@/components/HeroBanner';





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

            {banner?.bannerTitle && (
                <HeroBanner
                    bannerImg={banner.bannerImg[0]}
                    bannerTitle={banner?.bannerTitle}
                    bannerSubtitle={banner?.bannerSubtitle}
                />
            )}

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
                                                            dangerouslySetInnerHTML={{ __html: course.semOneSubject }}
                                                        ></div>
                                                        <div className="text-slate-800 text-sm leading-relaxed mt-4 flex flex-col gap-2"
                                                            dangerouslySetInnerHTML={{ __html: course.semTwoSubject }}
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