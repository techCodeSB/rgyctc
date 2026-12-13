"use client";

import React, { useEffect, useRef, useState } from "react";

const Slider = ({slides}) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);

    const showSlide = (index) => {
        setCurrentSlide((index + slides.length) % slides.length);
    };

    useEffect(() => {
        if (paused) return undefined;

        const interval = window.setInterval(() => {
            setCurrentSlide((slide) => (slide + 1) % slides.length);
        }, 4000);

        return () => window.clearInterval(interval);
    }, [paused]);

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
    };

    const handleTouchEnd = (event) => {
        if (touchStartX.current === null) return;

        const distance = event.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(distance) > 50) {
            showSlide(currentSlide + (distance < 0 ? 1 : -1));
        }
        touchStartX.current = null;
    };

    return (
        <>
            {/* <!-- 2. Hero Slider Section --> */}
            <section
                className="relative w-full h-80 md:h-screen bg-slate-900 overflow-hidden select-none"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                aria-roledescription="carousel"
                aria-label="RGYCTC image slider"
            >
                {/* <!-- Slides Wrapper --> */}
                <div id="hero-carousel" className="w-full h-full relative">
                    {slides.map((slide, index) => (
                        <div
                            key={slide}
                            className={`carousel-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
                                }`}
                            aria-hidden={currentSlide !== index}
                        >
                            <img src={slide} alt={slide.alt} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-slate-900/30"></div>
                        </div>
                    ))}
                </div>


                {/* <!-- Carousel Navigation Controls --> */}
                <button
                    type="button"
                    onClick={() => showSlide(currentSlide - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-950/30 hover:bg-brand-orange text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-30 focus:outline-none"
                    aria-label="Previous slide"
                >
                    <i className="fas fa-chevron-left text-sm"></i>
                </button>
                <button
                    type="button"
                    onClick={() => showSlide(currentSlide + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-950/30 hover:bg-brand-orange text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-30 focus:outline-none"
                    aria-label="Next slide"
                >
                    <i className="fas fa-chevron-right text-sm"></i>
                </button>

                {/* <!-- Slide Indicator Dots --> */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2.5 z-30" id="carousel-dots">
                    {slides.map((slide, index) => (
                        <button
                            key={slide}
                            type="button"
                            onClick={() => showSlide(index)}
                            className={`w-2.5 h-2.5 rounded-full border focus:outline-none transition-colors ${currentSlide === index
                                ? "bg-brand-orange border-brand-orange"
                                : "bg-white/40 hover:bg-white border-white/10"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={currentSlide === index ? "true" : undefined}
                        />
                    ))}
                </div>
            </section>
        </>
    )
}

export default Slider