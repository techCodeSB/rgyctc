import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import StudentVerificationForm from '@/components/StudentVefiForm'

const StudentVerification = () => {
    return (
        <>
            <Header />

            <HeroBanner bannerTitle={"Student Verification"}/>

            {/* Form */}
            <section className="my-10 bg-white w-full flex items-center justify-center">
                <StudentVerificationForm />
            </section>

            <Footer />
        </>
    )
}

export default StudentVerification