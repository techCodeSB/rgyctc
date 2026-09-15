"use client"
import React from 'react'
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';



const Gallery = ({ imgs }) => {
    return (
        <section className="py-16 bg-white min-h-150">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* <!-- Gallery Grid --> */}
                <div id="gallery-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <PhotoProvider>
                        {
                            imgs?.map((p, _) => {
                                return (
                                    <PhotoView src={p.img}>
                                        <div className="gallery-item relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer animate-galleryFade" data-category="campus" data-title="Main Campus Courtyard" data-desc="Students studying and socializing in the sun-drenched central campus lawn.">
                                            <img src={p.img} alt="Main Campus Courtyard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                            {/* <!-- Caption Overlay --> */}
                                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                                {/* <h3 className="text-white font-bold font-heading text-lg leading-snug">Main Campus Courtyard</h3>
                                                <p className="text-slate-200 text-xs mt-1">Students studying and socializing in the sun-drenched central campus lawn.</p> */}
                                            </div>
                                        </div>
                                    </PhotoView>
                                )
                            })
                        }
                    </PhotoProvider>

                </div>
            </div>
        </section>
    )
}

export default Gallery;