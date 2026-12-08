'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { toJpeg } from 'html-to-image'
import { getCertificateInfo } from '@/app/actions/getCertificateInfo.action'

// A4 portrait @ 96dpi
const CERT_W = 794
const CERT_H = 1123

const initialState = {
    success: false,
    error: null,
    student: null,
}

export default function MarksheetVerificationForm() {
    const [state, formAction, pending] = useActionState(getCertificateInfo, initialState)

    const certificateRef = useRef(null) // asli certificate (794x1123) - download isi ka hota hai
    const wrapperRef = useRef(null)     // available width measure karne ke liye
    const [scale, setScale] = useState(1)
    const [downloading, setDownloading] = useState(false)

    // Screen width ke hisaab se certificate scale karo
    useEffect(() => {
        const el = wrapperRef.current
        if (!el) return

        const update = () => {
            setScale(Math.min(1, el.clientWidth / CERT_W))
        }

        update()
        const ro = new ResizeObserver(update)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const handleDownload = async () => {
        if (!certificateRef.current) return

        try {
            setDownloading(true)

            // fonts aur images poori tarah load hone do
            await document.fonts.ready

            const dataUrl = await toJpeg(certificateRef.current, {
                quality: 1,
                pixelRatio: 3,
                cacheBust: true,
                backgroundColor: '#ffffff',
                width: CERT_W,
                height: CERT_H,
                style: {
                    margin: '0',
                    transform: 'none', // scale download mein apply nahi hoga
                },
            })

            const link = document.createElement('a')
            link.download = 'certificate.jpg'
            link.href = dataUrl
            link.click()
        } catch (err) {
            console.error('Certificate download failed:', err)
            alert('Download failed. Please try again.')
        } finally {
            setDownloading(false)
        }
    }

    // ------------------------------------------------------------------
    // DATA MAPPING
    // Apne asli data ke hisaab se sirf yahan properties badlo.
    // Abhi sab jagah demo (fallback) values hain.
    // ------------------------------------------------------------------
    const s = state?.student
    const percentage = ((
        Number(s?.semOneTheoryMarks || 0) +
        Number(s?.semOnePracticalMraks || 0) +
        Number(s?.semTwoTheoryMarks || 0) +
        Number(s?.semTwoPracticalMarks || 0)
    ) / 400) * 100;
    const data = {
        photo: s?.studentId?.profileImg || '',
        name: s?.studentId?.studentName || '',
        fatherName: s?.studentId?.fatherOrGurdianName || '',
        courseName: s?.studentId?.courseId?.courseName || '',
        courseDuration: s?.studentId?.courseId?.duration || '',
        centerName: s?.studentId?.centerId.centerName || '',
        regNo: s?.studentId?.registrationId || '',
        ascCode: s?.studentId?.centerId.centerId || '',
        totalFixTheory: s?.totalFixTheory || '200',
        totalFixPractical: s?.totalFixPractical || '200',
        totalTheory: Number(s?.semOneTheoryMarks || 0) + Number(s?.semTwoTheoryMarks || 0),
        totalPractical: Number(s?.semOnePracticalMraks || 0) + Number(s?.semTwoPracticalMarks || 0),
        percentage: `${percentage}%`,
        grade: s?.grade || '',
        result: s?.grade.toUpperCase() === "D" ? "FAIL" : 'PASS',
        issueDate: new Date(s?.createdAt).toLocaleDateString(),
        firstSemCourse: s?.studentId?.courseId?.semOneSubject || "",
        lastSemCourse: s?.studentId?.courseId?.semTwoSubject || "",
        firstSemTheory: s?.semOneTheoryMarks || "",
        firstSemPractical: s?.semOnePracticalMraks || "",
        lastSemTheory: s?.semTwoTheoryMarks || "",
        lastSemPractical: s?.semTwoPracticalMarks || "",

    }

    // Common text styles
    const textBlue = 'absolute font-bold text-blue-950'

    return (
        <>
            {!state?.student && (
                <div className="bg-gray-50 border border-gray-200 shadow-lg rounded p-5 text-gray-800 my-20 w-100">
                    <h1 className="underline text-center text-xl font-bold">
                        Marksheet Verification
                    </h1>
                    <form action={formAction} className="mt-10">
                        <div className="flex flex-col text-sm">
                            <label htmlFor="regId">Registration Id</label>
                            <input
                                type="text"
                                name="regId"
                                id="regId"
                                required
                                className="outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={pending}
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer"
                        >
                            {pending ? 'Searching...' : 'View'}
                        </button>
                    </form>

                    {/* ERROR */}
                    {state.error && (
                        <p className="text-red-500 mt-4 text-center">{state.error}</p>
                    )}
                </div>
            )}

            {/* Preview ke liye `true` hai. Production mein `state?.student &&` karo */}
            {state?.student && (
                <>
                    {/* Outer: available width measure karta hai */}
                    <div ref={wrapperRef} className="w-full">
                        {/* Scaled size ka box, taaki page ki height sahi rahe */}
                        <div
                            className="mx-auto"
                            style={{ width: CERT_W * scale, height: CERT_H * scale }}
                        >
                            {/* Asli certificate: hamesha 794x1123 */}
                            <div
                                ref={certificateRef}
                                className="relative"
                                style={{
                                    width: CERT_W,
                                    height: CERT_H,
                                    transform: `scale(${scale})`,
                                    transformOrigin: 'top left',
                                }}
                            >
                                <img
                                    src="./marksheet.jpeg"
                                    alt="Certificate"
                                    className="w-full h-full object-cover"
                                />

                                {/* Student photo */}
                                <img
                                    src={data.photo}
                                    alt=""
                                    className="absolute object-cover"
                                    style={{
                                        top: '9.7%',
                                        right: '17.2%',
                                        width: '14%',
                                        height: '10%',
                                    }}
                                />

                                {/* Student Name */}
                                <p
                                    className={textBlue}
                                    style={{ top: '23.5%', left: '28%', fontSize: '14px' }}
                                >
                                    {data.name}
                                </p>

                                {/* Father's Name */}
                                <p
                                    className={textBlue}
                                    style={{ top: '25.4%', left: '28%', fontSize: '14px' }}
                                >
                                    {data.fatherName}
                                </p>

                                {/* Course name */}
                                <p
                                    className={textBlue}
                                    style={{ top: '27.2%', left: '28%', fontSize: '14px' }}
                                >
                                    {data.courseName}
                                </p>

                                {/* Course Duration */}
                                <p
                                    className={textBlue}
                                    style={{ top: '29%', left: '28%', fontSize: '14px' }}
                                >
                                    {data.courseDuration}
                                </p>

                                {/* Center / ACS Name */}
                                <p
                                    className={textBlue}
                                    style={{ top: '30.7%', left: '28%', fontSize: '14px' }}
                                >
                                    {data.centerName}
                                </p>

                                {/* Student Registration */}
                                <p
                                    className={textBlue}
                                    style={{ top: '23.8%', right: '7.5%', fontSize: '12px' }}
                                >
                                    {data.regNo}
                                </p>

                                {/* ASC Code */}
                                <p
                                    className={textBlue}
                                    style={{ top: '25.8%', right: '10%', fontSize: '12px' }}
                                >
                                    {data.ascCode}
                                </p>

                                {/* Subjects */}
                                <div
                                    className="absolute text-black"
                                    style={{ bottom: '41.5%', left: '11.5%', fontSize: '12px' }}
                                >
                                    <p className="font-bold">Sem-I:</p>
                                    {
                                        data.firstSemCourse && (
                                            <p style={{ width: '50%', marginLeft: 6 }}
                                                dangerouslySetInnerHTML={{ __html: data.firstSemCourse }}>
                                            </p>
                                        )
                                    }

                                    <p className="font-bold" style={{ marginTop: 8 }}>
                                        Sem-II:
                                    </p>
                                    {
                                        data.lastSemCourse && (
                                            <p style={{ width: '50%', marginLeft: 6 }}
                                                dangerouslySetInnerHTML={{ __html: data.lastSemCourse }}
                                            >
                                            </p>
                                        )
                                    }

                                </div>

                                {/* Theory fix */}
                                <div
                                    className="absolute text-black font-bold"
                                    style={{ bottom: '41.5%', right: '36.5%', fontSize: '12px' }}
                                >
                                    <p>100</p>
                                    <p style={{ marginTop: 100 }}>100</p>
                                </div>

                                {/* Practical fix */}
                                <div
                                    className="absolute text-black font-bold"
                                    style={{ bottom: '41.5%', right: '27.5%', fontSize: '12px' }}
                                >
                                    <p>100</p>
                                    <p style={{ marginTop: 100 }}>100</p>
                                </div>

                                {/* Theory student */}
                                <div
                                    className="absolute text-black font-bold"
                                    style={{ bottom: '41.5%', right: '19.5%', fontSize: '12px' }}
                                >
                                    <p>{data.firstSemTheory}</p>
                                    <p style={{ marginTop: 100 }}>{data.lastSemTheory}</p>
                                </div>

                                {/* Practical student */}
                                <div
                                    className="absolute text-black font-bold"
                                    style={{ bottom: '41.5%', right: '11.5%', fontSize: '12px' }}
                                >
                                    <p>{data.firstSemPractical}</p>
                                    <p style={{ marginTop: 100 }}>{data.lastSemPractical}</p>
                                </div>

                                {/* Total fix theory */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '34%', right: '36.5%', fontSize: '12px' }}
                                >
                                    {data.totalFixTheory}
                                </p>

                                {/* Total fix practical */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '34%', right: '27.5%', fontSize: '12px' }}
                                >
                                    {data.totalFixPractical}
                                </p>

                                {/* Total theory */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '34%', right: '19.5%', fontSize: '12px' }}
                                >
                                    {data.totalTheory}
                                </p>

                                {/* Total practical */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '34%', right: '11.5%', fontSize: '12px' }}
                                >
                                    {data.totalPractical}
                                </p>

                                {/* Percentage */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '28%', left: '23.5%', fontSize: '14px' }}
                                >
                                    {data.percentage}
                                </p>

                                {/* Grade */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '26.2%', left: '23.5%', fontSize: '14px' }}
                                >
                                    {data.grade}
                                </p>

                                {/* Result */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '24.6%', left: '23.5%', fontSize: '14px' }}
                                >
                                    {data.result}
                                </p>

                                {/* Issue date */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '22.9%', left: '23.5%', fontSize: '14px' }}
                                >
                                    {data.issueDate}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Download Button */}
                    <div className="flex justify-center my-4">
                        <button
                            type="button"
                            onClick={handleDownload}
                            disabled={downloading}
                            className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white rounded py-2 px-6 cursor-pointer"
                        >
                            {downloading ? 'Downloading...' : 'Download'}
                        </button>
                    </div>
                </>
            )}
        </>
    )
}
