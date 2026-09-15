import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Slider from '@/components/Slider'
import React from 'react';
import homeModel from '@/models/home';
import dbConnect from '@/lib/connection';


const getData = async () => {
	try {
		await dbConnect()
		const data = await homeModel.findOne({})
		return data;
	} catch (err) {
		return null
	}
}

const Home = async () => {
	const homeData = await getData();



	return (
		<>
			<Header />

			<Slider />

			{/* <!-- 3. About Us Section --> */}
			<section id="about-section" className="py-20 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					{/* <!-- Left Column: Image with Overlays --> */}
					<div className="relative group">
						<div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-brand-teal to-brand-orange opacity-30 blur group-hover:opacity-40 transition-opacity"></div>
						<div className="relative bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100">
							<img src={homeData.aboutImg} alt="RGYCTC Campus" className="object-cover w-full h-80 sm:h-96 hover:scale-105 transition-transform duration-500" />
						</div>
					</div>

					{/* <!-- Right Column: Text Content --> */}
					<div className="space-y-6">
						<span className="text-xs font-bold text-brand-teal uppercase tracking-widest block"><i className="fas fa-info-circle mr-1.5"></i> About Our Institution</span>
						<h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-dark leading-tight">
							{homeData.aboutTitle}
						</h2>
						<p className="text-slate-500 leading-relaxed text-sm md:text-base">{homeData.aboutDesc}</p>
						<div className="pt-4">
							<a href="/about-us" className="bg-brand-teal hover:bg-brand-tealHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-6 py-3 rounded-full transition-all inline-block shadow-md">
								Read More Story
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* <!-- 4. Notice Board Section --> */}
			<section id="notice-section" className="py-20 bg-brand-lightBg">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
						{/* <!-- Left: Notice Board (7 cols) --> */}
						<div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-800 overflow-hidden flex flex-col h-105">
							{/* <!-- Header --> */}
							<div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
								<div className="flex items-center space-x-3">
									<i className="fas fa-bullhorn text-brand-orange text-lg"></i>
									<h3 className="font-bold font-heading text-sm tracking-wide text-white uppercase">Notice Board</h3>
								</div>
							</div>

							{/* <!-- Scrollable Content --> */}
							<div className="p-6 overflow-y-auto grow space-y-4 divide-y divide-slate-800 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
								{/* <!-- Notice 1 --> */}
								<div className="pt-0 pb-3 space-y-1">
									<div className="flex items-center justify-between">
										<span className="text-[9px] font-bold uppercase tracking-wider text-brand-orange px-2 py-0.5 rounded bg-brand-orange/10">Student Update</span>
										<span className="text-[9px] text-slate-400 font-medium"><i className="far fa-calendar-alt mr-1"></i> June 2026</span>
									</div>
									<h4 className="font-bold text-xs text-slate-100 hover:text-brand-orange transition-colors">STUDENT REGISTRATION DUES</h4>
									<p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">
										This is request to all of “RGYCTC” center directors: Kindly clear all of your due payments regarding student registration fees within the first week of every month, so that we can serve you as best as possible.
									</p>
								</div>
							</div>
						</div>

						{/* <!-- Right: Call to Action (5 cols) --> */}
						<div className="lg:col-span-5 bg-linear-to-br from-brand-teal to-brand-tealHover text-white rounded-2xl shadow-xl p-8 flex flex-col justify-between relative overflow-hidden border border-brand-tealHover/30">
							<div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
								<i className="fas fa-graduation-cap text-[200px]"></i>
							</div>
							<div className="space-y-4 relative z-10">
								<span className="inline-block bg-white/10 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">{homeData.openAdmissionTitle}</span>
								<h3 className="text-2xl md:text-3xl font-bold font-heading leading-tight">{homeData.openAdmissionSubtitle}</h3>
								<p className="text-teal-100 text-sm leading-relaxed font-sans">
									{homeData.openAdmissionDesc}
								</p>
							</div>
							<div className="pt-6 space-y-3 relative z-10">
								{/* <a href="student-enquiry.html" className="block text-center bg-brand-orange hover:bg-brand-orangeHover text-white font-bold font-heading uppercase text-xs tracking-wider py-3.5 rounded-xl transition-all shadow-md">
									Submit Student Enquiry
								</a> */}
								<a href="franchise-enquiry.html" className="block text-center bg-white/10 hover:bg-white/20 text-white font-bold font-heading uppercase text-xs tracking-wider py-3.5 rounded-xl transition-all border border-white/20">
									Apply for Franchise License
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* <!-- 5. Top Categories & Popular Courses --> */}
			<section id="courses-section" className="py-20 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					{/* <!-- Title & Top Row --> */}
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
						<div className="space-y-2 max-w-xl">
							<span className="text-xs font-bold text-brand-orange uppercase tracking-widest block">Top Categories</span>
							<h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-dark">{homeData.topCategoryTitle}</h2>
							<p className="text-slate-500 text-sm md:text-base">
								{homeData.topCategorySubtitle}
							</p>
						</div>
						<div>
							<a href="all-courses.html" className="bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-6 py-3.5 rounded-full transition-all inline-block shadow-md">
								View All Courses
							</a>
						</div>
					</div>

					{/* <!-- Course Grid (3 Cards) --> */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{/* <!-- Card 1: DCTTC --> */}
						<div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-slate-100 flex flex-col justify-between">
							<a href="computer-courses.html" className="block overflow-hidden relative group">
								<img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600" alt="DCTTC Course" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
								<span className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">12 Months Diploma</span>
							</a>
							<div className="p-6 grow flex flex-col justify-between space-y-4">
								<div className="space-y-2">
									<h3 className="text-xl font-bold font-heading text-brand-dark hover:text-brand-orange transition-colors">
										<a href="computer-courses.html">Diploma in Computer Teacher Training (DCTTC)</a>
									</h3>
									<p className="text-slate-500 text-xs leading-relaxed font-sans">
										Learn Operating Systems, Photoshop, Corel Draw, HTML, Javascript, C Programming, and hardware setup/printer configuration.
									</p>
								</div>
								<div className="pt-2 border-t border-slate-100 flex items-center justify-between">
									<span className="text-brand-teal font-bold text-sm">Professional</span>
									<a href="student-enquiry.html" className="text-brand-orange hover:text-brand-orangeHover font-semibold text-xs flex items-center space-x-1 group">
										<span>Enquire Now</span>
										<i className="fas fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"></i>
									</a>
								</div>
							</div>
						</div>

						{/* <!-- Card 2: CITA --> */}
						<div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-slate-100 flex flex-col justify-between">
							<a href="computer-courses.html" className="block overflow-hidden relative group">
								<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600" alt="CITA Course" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
								<span className="absolute top-4 left-4 bg-brand-teal text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">6 Months Certificate</span>
							</a>
							<div className="p-6 grow flex flex-col justify-between space-y-4">
								<div className="space-y-2">
									<h3 className="text-xl font-bold font-heading text-brand-dark hover:text-brand-orange transition-colors">
										<a href="computer-courses.html">Certificate in Information Technology & Application (CITA)</a>
									</h3>
									<p className="text-slate-500 text-xs leading-relaxed font-sans">
										Fundamental module covering Windows OS, Linux, MS Office, typing speeds (English/Bengali), and internet banking basics.
									</p>
								</div>
								<div className="pt-2 border-t border-slate-100 flex items-center justify-between">
									<span className="text-brand-teal font-bold text-sm">Foundational</span>
									<a href="student-enquiry.html" className="text-brand-orange hover:text-brand-orangeHover font-semibold text-xs flex items-center space-x-1 group">
										<span>Enquire Now</span>
										<i className="fas fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"></i>
									</a>
								</div>
							</div>
						</div>

						{/* <!-- Card 3: DFA --> */}
						<div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-slate-100 flex flex-col justify-between">
							<a href="computer-courses.html" className="block overflow-hidden relative group">
								<img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600" alt="DFA Course" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
								<span className="absolute top-4 left-4 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">6 Months Diploma</span>
							</a>
							<div className="p-6 grow flex flex-col justify-between space-y-4">
								<div className="space-y-2">
									<h3 className="text-xl font-bold font-heading text-brand-dark hover:text-brand-orange transition-colors">
										<a href="computer-courses.html">Diploma in Financial Accounting (DFA)</a>
									</h3>
									<p className="text-slate-500 text-xs leading-relaxed font-sans">
										Professional double-entry accounting processes using Tally Prime, GST filing frameworks, ledger audit cards, and payroll setups.
									</p>
								</div>
								<div className="pt-2 border-t border-slate-100 flex items-center justify-between">
									<span className="text-brand-teal font-bold text-sm">Accounting</span>
									<a href="student-enquiry.html" className="text-brand-orange hover:text-brand-orangeHover font-semibold text-xs flex items-center space-x-1 group">
										<span>Enquire Now</span>
										<i className="fas fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"></i>
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* <!-- 6. Our Popular Activities Section --> */}
			<section id="activities-section" className="py-20 bg-brand-lightBg">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
					{/* <!-- Header --> */}
					<div className="text-center space-y-3 max-w-xl mx-auto">
						<span className="text-xs font-bold text-brand-teal uppercase tracking-widest block"><i className="fas fa-laptop-code mr-1.5"></i> Practical & Training</span>
						<h2 className="text-3xl font-bold font-heading text-brand-dark">{homeData.trainingTitle}</h2>
						<p className="text-slate-500 text-sm">
							{homeData.trainingDesc}
						</p>
					</div>

					{/* <!-- Activities Grid --> */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{
							homeData.trainingCards.map((tData, i) => {
								return <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-100 flex flex-col group transition-all duration-300">
									<div className="overflow-hidden relative h-48">
										<img src={tData.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
									</div>
									<div className="p-6 space-y-2 grow">
										<h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-orange transition-colors">{tData.title}</h3>
										<p className="text-slate-500 text-xs leading-relaxed font-sans">
											{tData.desc}
										</p>
									</div>
								</div>
							})
						}
					</div>
				</div>
			</section>

			{/* <!-- 7. Achievements Section --> */}
			<section id="achievements-section" className="py-20 bg-slate-900 text-white relative overflow-hidden">
				{/* <!-- Floating shapes/glows --> */}
				<div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none"></div>
				<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none"></div>

				<div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12 relative z-10">
					{/* <!-- Header --> */}
					<div className="text-center space-y-3 max-w-xl mx-auto">
						<span className="text-xs font-bold text-brand-orange uppercase tracking-widest block"><i className="fas fa-award mr-1.5"></i> Excellence & Verification</span>
						<h2 className="text-3xl font-bold font-heading text-white">{homeData.verificationTitle}</h2>
						<p className="text-slate-400 text-sm">
							{homeData.verificationDesc}
						</p>
					</div>
					<div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
						{
							homeData.verificationCards.map((vData, i) => {
								return (
									<div key={i} className="bg-slate-950/40 backdrop-blur-md border border-slate-800 p-6 md:p-8 rounded-2xl text-center space-y-2 hover:border-brand-orange/40 transition-colors">
										<div className="text-brand-orange text-3xl mx-auto mb-2" >
											<i class={vData.icon}></i>
										</div>
										<span className="block text-3xl md:text-4xl font-extrabold font-heading text-white">{vData.title}</span>
										<span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{vData.subtitle}</span>
									</div>
								)
							})
						}
					</div>
				</div>
			</section>

			{/* <!-- 8. Our Experienced Staffs Section --> */}
			<section id="staffs-section" className="py-20 bg-brand-lightBg">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
					{/* <!-- Header --> */}
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
						<div className="space-y-3 max-w-xl">
							<span className="text-xs font-bold text-brand-teal uppercase tracking-widest block"><i className="fas fa-users-cog mr-1.5"></i> Management & Faculty</span>
							<h2 className="text-3xl font-bold font-heading text-brand-dark">{homeData.facultyTitle}</h2>
							<p className="text-slate-500 text-sm">
								{homeData.facultyDesc}
							</p>
						</div>
						<div>
							<a href="instructors.html" className="bg-brand-teal hover:bg-brand-tealHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-6 py-3.5 rounded-full transition-all inline-block shadow-md">
								View All Faculty
							</a>
						</div>
					</div>

					{/* <!-- Staff Grid (Top 4 Staff) --> */}
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
						{/* <!-- Staff 1 --> */}
						<div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between p-6 space-y-4 group">
							<div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-sm">
								<img src="https://rgyctc.org/assets/images/teachers/thumb/1550233229128803.jpg" alt="Gorachand Maity" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
							</div>
							<div className="space-y-1">
								<h3 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-orange transition-colors">Gorachand Maity</h3>
								<span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block">Director</span>
							</div>
							<p className="text-slate-500 text-xs leading-relaxed font-sans">
								Providing the long-term vision, leadership, and resources to build computer literacy in our youth.
							</p>
							<div className="flex items-center justify-center space-x-3 text-slate-400 pt-2 border-t border-slate-100">
								<a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-facebook"></i></a>
								<a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-twitter"></i></a>
								<a href="#" className="hover:text-brand-orange transition-colors"><i className="fab fa-linkedin"></i></a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* <!-- 9. Testimonials Section (What People Says) --> */}
			<section id="testimonials-section" className="py-20 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
					{/* <!-- Left Info Block --> */}
					<div className="lg:col-span-5 space-y-6">
						<span className="text-xs font-bold text-brand-orange uppercase tracking-widest block"><i className="fas fa-comments mr-1.5"></i> Testimonials</span>
						<h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-dark leading-tight">
							{homeData.testimonialTitle}
						</h2>
						<p className="text-slate-500 text-sm leading-relaxed font-sans">
							{homeData.testimonialDesc}
						</p>
						{/* <!-- Global Ratings block --> */}
						<div className="flex items-center space-x-6 pt-4">
							<div className="text-center bg-brand-lightBg p-4 rounded-xl shadow-sm border border-slate-100 grow max-w-35">
								<span className="block text-3xl font-extrabold text-brand-dark leading-none">4.8</span>
								<div className="flex justify-center text-brand-orange text-xs my-2">
									<i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
								</div>
								<span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block leading-none">2,394 Ratings</span>
							</div>
							<div className="text-center bg-brand-lightBg p-4 rounded-xl shadow-sm border border-slate-100 grow max-w-35">
								<span className="block text-3xl font-extrabold text-brand-dark leading-none">4.9/5</span>
								<span className="block text-xs font-bold text-brand-teal mt-2">Top Platform</span>
								<span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block leading-none">Average Review</span>
							</div>
						</div>
					</div>

					{/* <!-- Right Reviews Grid (4 Review Cards) --> */}
					<div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* <!-- Review 1 --> */}
						<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow relative">
							<div className="flex justify-between items-start">
								<div className="flex items-center space-x-3">
									<img src="https://rgyctc.org/assets/images/testimonials/thumb/1545878144177823.jpg" alt="Arnab Mahapatra" className="w-10 h-10 rounded-full object-cover" />
									<div>
										<h6 className="font-bold text-sm text-brand-dark">Arnab Mahapatra</h6>
										<span className="text-[10px] text-slate-400 block">Student Graduate</span>
									</div>
								</div>
								<div className="flex text-brand-orange text-[10px]">
									<i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
								</div>
							</div>
							<p className="text-slate-500 text-xs leading-relaxed italic font-sans">
								"The hands-on lab practice at RGYCTC helped me master web design coding. The trainers are always supportive and clear up doubts patiently."
							</p>
						</div>

					</div>
				</div>
			</section>

			{/* <!-- Accreditation Board Logos Ticker --> */}
			<section className="py-12 bg-white border-t border-b border-slate-100 overflow-hidden">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6">
					<div className="text-center space-y-1">
						<span className="text-xs font-bold text-brand-orange uppercase tracking-widest block">Accreditations & Registrations</span>
						<h3 className="text-xl font-bold font-heading text-brand-dark">
							{homeData.registrationTitle}</h3>
					</div>

					{/* <!-- Sliding Track --> */}
					<div className="relative w-full overflow-x-hidden flex select-none pointer-events-none">
						{/* <!-- Inline style animation custom to extended config --> */}
						<div className="flex space-x-12 animate-marquee whitespace-nowrap py-4">
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880555102146.png" alt="Accreditation Logo 1" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880560547299.png" alt="Accreditation Logo 2" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880566164527.png" alt="Accreditation Logo 3" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880700218540.png" alt="Accreditation Logo 4" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880711944636.png" alt="Accreditation Logo 5" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545882142557814.png" alt="Accreditation Logo 6" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1549857142858837.png" alt="Accreditation Logo 7" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1551961097212200.jpg" alt="Accreditation Logo 8" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1551961115302404.jpg" alt="Accreditation Logo 9" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
						</div>
						<div className="flex space-x-12 animate-marquee2 absolute top-0 left-0 whitespace-nowrap py-4">
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880555102146.png" alt="Accreditation Logo 1" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880560547299.png" alt="Accreditation Logo 2" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880566164527.png" alt="Accreditation Logo 3" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880700218540.png" alt="Accreditation Logo 4" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545880711944636.png" alt="Accreditation Logo 5" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1545882142557814.png" alt="Accreditation Logo 6" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1549857142858837.png" alt="Accreditation Logo 7" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1551961097212200.jpg" alt="Accreditation Logo 8" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
							<img src="https://rgyctc.org/assets/images/certificates/thumb/1551961115302404.jpg" alt="Accreditation Logo 9" className="h-14 w-auto object-contain inline-block filter hover:grayscale-0 transition-all" />
						</div>
					</div>
				</div>
			</section>

			{/* <!-- 9. Footer --> */}
			<Footer />
		</>
	)
}

export default Home