import Footer from '@/components/Footer'
import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import CertificationVerificationForm from '@/components/CertificateVerifyForm'

const CertificateVerification = () => {
    return (
        <>
            <Header />
            <HeroBanner bannerTitle={"Certificate Verification"}/>

            {/* Form */}
            <section className="my-10 bg-white w-full flex flex-col items-center justify-center">
                <CertificationVerificationForm />
            </section>

            <Footer />
        </>
    )
}

export default CertificateVerification;