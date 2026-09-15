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

const CenterRequest = async () => {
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
                    <h3 className="text-2xl md:text-3xl font-bold font-heading">Center Request</h3>
                </div>
            </section>

            {/* FORM Section */}
            <section className='my-10 bg-white w-full flex items-center justify-center'>
                <div className='bg-gray-50 shadow-lg rounded p-5 text-gray-800 w-[90%] md:w-[60%] border border-gray-200'>
                    <h1 className='text-center text-xl font-bold'>New Center Request</h1>
                    <form action="" className='mt-10'>
                        <div className='flex flex-col text-sm'>
                            <label htmlFor="centerId">Center Name*</label>
                            <input type="text" name="center_name" id="centerId"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label >Name of the Center Head*</label>
                            <input type="text" name="center_head"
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

                        {/* ============================= [Home Address] ==================== */}
                        {/* ================================================================= */}
                        <h1 className='mt-4 font-semibold text-sm uppercase'>Home Address</h1>
                        <div className='flex flex-col mt-2 text-sm'>
                            <label>Address*</label>
                            <input type="text" name="home_address"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>City*</label>
                            <input type="text" name="home_city"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Zip Code*</label>
                            <input type="text" name="home_zip_code"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Select State*</label>
                            <select name="home_state" id=""
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'

                            >
                                <option value="">WestBengal</option>
                            </select>
                        </div>

                        {/* =========================== [Institute Address] ================= */}
                        {/* ================================================================= */}
                        <h1 className='mt-4 font-semibold text-sm uppercase'>Institute Address</h1>
                        <div className='flex flex-col mt-2 text-sm'>
                            <label>Address*</label>
                            <input type="text" name="institute_address"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>City*</label>
                            <input type="text" name="institute_city"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Zip Code*</label>
                            <input type="text" name="institute_zip_code"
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


                        {/* =========================== [Upload Documents] ================= */}
                        {/* ================================================================= */}
                        <h1 className='mt-4 font-semibold text-sm uppercase'>Upload Documents</h1>
                        <div className='flex flex-col mt-2 text-sm'>
                            <label>Colour Passport Size Photograph of The Head of The Institute*</label>
                            <input type="file"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Voter Card of The Institute Head (Both Side in One Page)*</label>
                            <input type="file" name="institute_zip_code"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Pan Card of The Institute Head*</label>
                            <input type="file" name="institute_zip_code"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label>Lince Fees Bank Deposite Copy*</label>
                            <input type="file" name="institute_zip_code"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>

                        <div className='flex flex-col items-start gap-2 mt-10 text-sm'>
                            <input type="checkbox"
                                name="institute_zip_code"
                                id='terms'
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                            <label htmlFor="terms">
                                I hereby certify that the context stated above are correct and true to my knowledge and belief and hereby confirm that our Organization / Society / Trust is free from any legal / official disputes whatsover.I accept that any facts stated above. I found incorrect will automatically result in cancellation for nominations associate.However I will have no right whatsover to fight / challenge legally against the judgment in any court of law
                            </label>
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

export default CenterRequest;