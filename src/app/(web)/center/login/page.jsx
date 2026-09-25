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

const CenterLogin = async () => {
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
                    <h3 className="text-2xl md:text-3xl font-bold font-heading">CENTRE LOGIN</h3>
                </div>
            </section>

            {/* Login FORM Section */}
            <section className='my-10 bg-white w-full flex items-center justify-center'>
                <div className='bg-gray-50 border border-gray-200 shadow-lg rounded p-5 text-gray-800 my-30 w-100'>
                    <h1 className='underline text-center text-xl font-bold'>Login</h1>
                    <form action="" className='mt-10'>
                        <div className='flex flex-col text-sm'>
                            <label htmlFor="centerId">Centre ID</label>
                            <input type="text" name="centerId" id="centerId"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <div className='flex flex-col mt-5 text-sm'>
                            <label htmlFor="password">Password</label>
                            <input type="password" name="password" id="password"
                                required
                                className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                            />
                        </div>
                        <button 
                        type='submit'
                        className='w-full bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer'>
                            Login
                        </button>
                    </form>
                </div>
            </section>


            <Footer />
        </>
    )
}

export default CenterLogin