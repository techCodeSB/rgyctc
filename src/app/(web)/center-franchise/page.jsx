import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import aboutModel from '@/models/about';
import dbConnect from '@/lib/connection';


const getData = async () => {
    try {
        await dbConnect()
        const data = await aboutModel.findOne({})
        return data;
    } catch (err) {
        return null
    }
}

const CenterFranchise = async () => {
    const aboutData = await getData();

    return (
        <>
            <Header />

            {/* <!-- 2. Page Hero Banner --> */}
            <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920" alt="About Banner"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold font-heading">Center Franchise</h3>
                </div>
            </section>

            {/* FORM Section */}
            <section className='my-10 bg-white w-full flex items-center justify-center'>
                <div className='bg-gray-50 shadow-lg rounded p-5 text-gray-800 w-[90%] md:w-[60%] border border-gray-200'>
                    <h1 className='text-center text-xl font-bold'>Franchise Enquiry Form</h1>
                    <form action="" className='mt-10'>
                        <div className='flex flex-col text-sm'>
                            <label htmlFor="centerId">Name*</label>
                            <input type="text" name="name" id="centerId"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Email Id*</label>
                            <input type="email" name="email"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Phone Number*</label>
                            <input type="text" name="phone"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>City*</label>
                            <input type="text" name="city"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Select State*</label>
                            <select name="institute_state" id=""
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'

                            >
                                <option value="">WestBengal</option>
                            </select>
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Subject*</label>
                            <input type="text" name="city"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Message*</label>
                            <textarea
                            required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            ></textarea>
                        </div>


                        <button
                            type='submit'
                            className='w-30 bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer'>
                            Submit
                        </button>
                    </form>
                </div>
            </section>


            <Footer />
        </>
    )
}

export default CenterFranchise;