export const dynamic = "force-dynamic";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ToastProvider } from "@/components/toast";



export const metadata = {
	title: "Rajeev Gandhi Youth Computer Training centre",
	description: "Rajeev Gandhi Youth Computer Training centre | a Computer training centre",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en"  >
			<head>
				{/* Google Fonts */}
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
				<link
					href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
					rel="stylesheet"
				/>
				{/* FontAwesome Icons */}
				<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

        {/* Favicon */}
        <link rel="icon" type="image/webp" href="/logo.webp" />
			</head>

			<body className="min-h-full flex flex-col">
				<ToastProvider>
					{children}
				</ToastProvider>

				{/* <Script
					id="hero-carousel-script"
					strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: `
              let currentSlide = 0;
              const slides = document.querySelectorAll('.carousel-slide');
              const dots = document.querySelectorAll('#carousel-dots button');
              let slideInterval = setInterval(nextSlide, 4000);

              function showSlide(n) {
                slides[currentSlide].classList.remove('opacity-100', 'z-10');
                slides[currentSlide].classList.add('opacity-0');
                dots[currentSlide].classList.remove('bg-brand-orange', 'border-brand-orange');
                dots[currentSlide].classList.add('bg-white/40', 'border-white/10');

                currentSlide = (n + slides.length) % slides.length;

                slides[currentSlide].classList.remove('opacity-0');
                slides[currentSlide].classList.add('opacity-100', 'z-10');
                dots[currentSlide].classList.remove('bg-white/40', 'border-white/10');
                dots[currentSlide].classList.add('bg-brand-orange', 'border-brand-orange');
              }

              function nextSlide() {
                showSlide(currentSlide + 1);
              }

              function prevSlide() {
                showSlide(currentSlide - 1);
              }

              function gotoSlide(n) {
                showSlide(n);
                resetInterval();
              }

              function resetInterval() {
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 4000);
              }
            `,
					}}
				/> */}

				{/* <Script src="/assets/js/app.js" strategy="afterInteractive" /> */}
			</body>
		</html>
	);
}