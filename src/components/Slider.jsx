import React from 'react'

const Slider = () => {
    return (
        <>
            {/* <!-- 2. Hero Slider Section --> */}
            <section className="relative w-full h-80 md:h-screen bg-slate-900 overflow-hidden select-none">
                {/* <!-- Slides Wrapper --> */}
                <div id="hero-carousel" className="w-full h-full relative">
                    {/* <!-- Slide 1 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-100 transition-opacity duration-1000 ease-in-out z-10">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1545717332217970.jpg" alt="RGYCTC Campus" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 2 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1545717362407129.jpg" alt="RGYCTC Lab" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 3 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1546067568307627.jpg" alt="RGYCTC Students" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 4 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1550117957547018.jpg" alt="RGYCTC Training" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 5 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1550118811126978.jpg" alt="RGYCTC Certification" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 6 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1568349213394909.jpg" alt="RGYCTC Practical Training" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                    {/* <!-- Slide 7 --> */}
                    <div className="carousel-slide absolute inset-0 opacity-0 transition-opacity duration-1000 ease-in-out">
                        <img src="https://rgyctc.org/assets/fontend/images/sliders/1568349621348464.jpg" alt="RGYCTC Classroom" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-900/30"></div>
                    </div>
                </div>


                {/* <!-- Carousel Navigation Controls --> */}
                <button onclick="prevSlide()" className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-950/30 hover:bg-brand-orange text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-30 focus:outline-none">
                    <i className="fas fa-chevron-left text-sm"></i>
                </button>
                <button onclick="nextSlide()" className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-950/30 hover:bg-brand-orange text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-30 focus:outline-none">
                    <i className="fas fa-chevron-right text-sm"></i>
                </button>

                {/* <!-- Slide Indicator Dots --> */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2.5 z-30" id="carousel-dots">
                    <button onclick="gotoSlide(0)" className="w-2.5 h-2.5 rounded-full bg-brand-orange border border-brand-orange focus:outline-none" aria-label="Slide 1"></button>
                    <button onclick="gotoSlide(1)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 2"></button>
                    <button onclick="gotoSlide(2)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 3"></button>
                    <button onclick="gotoSlide(3)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 4"></button>
                    <button onclick="gotoSlide(4)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 5"></button>
                    <button onclick="gotoSlide(5)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 6"></button>
                    <button onclick="gotoSlide(6)" className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white border border-white/10 focus:outline-none" aria-label="Slide 7"></button>
                </div>
            </section>
        </>
    )
}

export default Slider