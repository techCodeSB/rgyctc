import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import MarksheetVerificationForm from '@/components/MarksheetVerifyForm'

const MarksheetVerification = () => {
    return (
        <>
            <Header />
            <HeroBanner bannerTitle={"Certificate Verification"}/>

            {/* Form */}
            <section className="my-10 bg-white w-full flex flex-col items-center justify-center">
                <MarksheetVerificationForm />
            </section>

            <Footer />
        </>
    )
}

export default MarksheetVerification;