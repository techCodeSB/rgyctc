import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react';
import CenterFranchiseForm from '@/components/CenterFranchiseForm';


const CenterFranchise = async () => {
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
                    <CenterFranchiseForm />
                </div>
            </section>

            <Footer />
        </>
    )
}

export default CenterFranchise;