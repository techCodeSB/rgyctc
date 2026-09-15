import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'

const CertificateVerification = () => {
    return (
        <>
            <Header/>
            
            {/* <!-- 2. Page Hero Banner --> */}
            <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                    <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920" alt="Certificate Verification" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                    <span className="text-brand-orange uppercase text-xs font-bold tracking-widest block">Credential Search</span>
                    <h1 className="text-4xl md:text-5xl font-bold font-heading">Certificate Verification</h1>
                    <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                        Authenticate graduation and course completion credentials issued by Online Courses.
                    </p>
                </div>
            </section>

            {/* <!-- 3. Lookup Section --> */}
            <section className="py-20 bg-brand-lightBg">
                <div className="max-w-4xl mx-auto px-6">
                    {/* <!-- Search Card --> */}
                    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 md:p-10 mb-10">
                        <h2 className="text-xl font-bold text-brand-dark font-heading mb-4 text-center md:text-left">Enter Certificate ID</h2>
                        <form id="verify-form" className="flex flex-col md:flex-row gap-4">
                            <div className="relative grow">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <i className="fas fa-certificate"></i>
                                </div>
                                <input type="text" id="cert-code" className="w-full pl-11 pr-4 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all font-semibold text-slate-800 tracking-wide" placeholder="Enter Certificate Code (e.g. CERT202688)" value="CERT202688" />
                            </div>
                            <button type="submit" className="bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-8 py-4 rounded-2xl transition-all duration-300 shadow-md">
                                Verify Credential
                            </button>
                        </form>
                        <p className="text-[11px] text-slate-450 mt-3 text-center md:text-left font-medium">
                            <i className="fas fa-info-circle mr-1 text-slate-400"></i> Try searching for <span className="font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded cursor-pointer select-all" onclick="document.getElementById('cert-code').value='CERT202688'">CERT202688</span> for demo record validation.
                        </p>
                    </div>

                    {/* <!-- Result Destination --> */}
                    <div id="verify-result" className="transition-all duration-500">
                        {/* <!-- Javascript will load the results card here --> */}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default CertificateVerification