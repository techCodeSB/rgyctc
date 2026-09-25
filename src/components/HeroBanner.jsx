import React from 'react'

const HeroBanner = ({ bannerImg, bannerTitle, bannerSubtitle }) => {
    return (
        <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
            {bannerImg && (
                <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                    <img src={bannerImg} alt="About Banner"
                        className="w-full h-full object-cover"
                    />
                </div>
            )}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold font-heading">{bannerTitle}</h1>
                <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
                    {bannerSubtitle}
                </p>
            </div>
        </section>
    )
}

export default HeroBanner;