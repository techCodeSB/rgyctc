'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { toJpeg } from 'html-to-image'
import { getCertificateInfo } from '@/app/actions/getCertificateInfo.action'

// A4 landscape @ 96dpi
const CERT_W = 1123
const CERT_H = 794

const initialState = {
    success: false,
    error: null,
    student: null,
}

export default function CertifiateVerificationForm() {
    const [state, formAction, pending] = useActionState(getCertificateInfo, initialState)

    const certificateRef = useRef(null) // asli certificate (1123x794) - download isi ka hota hai
    const wrapperRef = useRef(null)     // available width measure karne ke liye
    const [scale, setScale] = useState(1)
    const [downloading, setDownloading] = useState(false)

    // Screen width ke hisaab se certificate scale karo.
    // NOTE: wrapper sirf tab render hota hai jab state.student ho, isliye dependency mein add kiya hai.
    const hasStudent = !!state?.student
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
    }, [hasStudent])

    const handleDownload = async () => {
        if (!certificateRef.current) return

        try {
            setDownloading(true)

            // fonts aur images poori tarah load hone do
            await document.fonts.ready

            const options = {
                quality: 1,
                pixelRatio: 2, // 3 mobile pe memory limit se fail ho sakta hai
                cacheBust: true,
                backgroundColor: '#ffffff',
                width: CERT_W,
                height: CERT_H,
                skipFonts: true, // cross-origin font CSS error se bachne ke liye
                style: {
                    margin: '0',
                    transform: 'none', // scale download mein apply nahi hoga
                },
            }

            // Pehli call images ko warm-up karti hai (Safari/Chrome mein aksar blank aata hai)
            await toJpeg(certificateRef.current, options).catch(() => {})
            const dataUrl = await toJpeg(certificateRef.current, options)

            const link = document.createElement('a')
            link.download = 'certificate.jpg'
            link.href = dataUrl
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (err) {
            console.error(
                'Certificate download failed:',
                err?.type || err?.message || err,
                err?.target?.src
            )
            alert('Download failed. Please try again.')
        } finally {
            setDownloading(false)
        }
    }

    function getCourseDuration(admissionDate, duration) {
        const start = new Date(admissionDate)

        // "2 months" -> 2, "months"
        const [value, unit] = duration.toLowerCase().split(' ')
        const num = parseInt(value)

        const end = new Date(start)

        if (unit.startsWith('month')) {
            end.setUTCMonth(end.getUTCMonth() + num)
        } else if (unit.startsWith('year')) {
            end.setUTCFullYear(end.getUTCFullYear() + num)
        } else if (unit.startsWith('week')) {
            end.setUTCDate(end.getUTCDate() + num * 7)
        } else if (unit.startsWith('day')) {
            end.setUTCDate(end.getUTCDate() + num)
        }

        // end date = last day of course (ek din pehle)
        end.setUTCDate(end.getUTCDate() - 1)

        const format = (d) => {
            const day = String(d.getUTCDate()).padStart(2, '0')
            const month = d
                .toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })
                .toUpperCase()
            return `${day}-${month}-${d.getUTCFullYear()}`
        }

        return `${format(start)} to ${format(end)}`
    }

    const student = state?.student

    return (
        <>
            {!student && (
                <div className="bg-gray-50 border border-gray-200 shadow-lg rounded p-5 text-gray-800 my-20 w-full max-w-sm mx-auto">
                    <h1 className="underline text-center text-xl font-bold">
                        Certificate Verification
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

            {student && (
                <>
                    {/* Outer: available width measure karta hai */}
                    <div ref={wrapperRef} className="w-full">
                        {/* Scaled size ka box, taaki page ki height sahi rahe */}
                        <div
                            className="mx-auto"
                            style={{ width: CERT_W * scale, height: CERT_H * scale }}
                        >
                            {/* Asli certificate: hamesha 1123x794 */}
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
                                    src="./certificate.jpeg"
                                    alt="Certificate"
                                    crossOrigin="anonymous"
                                    className="w-full h-full object-cover"
                                />

                                {/* Student photo (sirf tab jab ho) */}
                                {student.studentId?.profileImg && (
                                    <img
                                        src={student.studentId.profileImg}
                                        alt=""
                                        crossOrigin="anonymous"
                                        className="absolute object-cover"
                                        style={{
                                            top: '11%',
                                            right: '16%',
                                            width: '10%',
                                            height: '15%',
                                        }}
                                    />
                                )}

                                {/* Student reg no. */}
                                <p
                                    className="absolute text-right font-bold text-blue-950"
                                    style={{ top: '29.5%', right: '8%', fontSize: '18px' }}
                                >
                                    {student.studentId.registrationId}
                                </p>

                                {/* Details */}
                                <div
                                    className="absolute text-blue-950 text-justify"
                                    style={{
                                        top: '39.5%',
                                        left: '10%',
                                        fontSize: '17px',
                                        width: '82%',
                                        textIndent: '50.7px',
                                    }}
                                >
                                    This is to certify that <span className='font-bold'>{student.studentId.studentName}</span>,{' '}
                                    {student.studentId.gender === 'male' ? 'S/O' : 'D/O'}{' '}
                                    {student.studentId.fatherOrGurdianName}, has
                                    Successfully Completed {student.studentId.courseId.duration}{' '}
                                    Course{' '}
                                    <span className="uppercase font-bold">
                                        {student.studentId.courseId.courseName}
                                    </span>{' '}
                                    during the period of{' '}
                                    {getCourseDuration(
                                        student.studentId.addmissionDate,
                                        student.studentId.courseId.duration
                                    )}{' '}
                                    conducted by RAJEEV GANDHI YOUTH COMPUTER TRAINING CENTRE and
                                    obtained the grade <span className='font-bold'>"{student.grade}"</span> in recognition of
                                    his/her success, this certificate is awarded

                                    <p
                                        style={{
                                            marginTop: 24,
                                            fontSize: '17px',
                                            textIndent: '50.7px',
                                        }}
                                    >
                                        Authorized Study Center:{' '}
                                        <span className="uppercase font-bold">
                                            {student.studentId.centerId.centerName}
                                        </span>
                                        , Resides at - {student.studentId.centerId.address}
                                    </p>
                                </div>

                                {/* Certificate No */}
                                <p
                                    className="absolute font-bold text-blue-950 text-justify"
                                    style={{
                                        bottom: '18.1%',
                                        left: '15%',
                                        width: '82%',
                                        fontSize: '17px',
                                        textIndent: '50.7px',
                                    }}
                                >
                                    {student.certificateNumber}
                                </p>

                                {/* Date of issue */}
                                <p
                                    className="absolute font-bold text-blue-950 text-justify"
                                    style={{
                                        bottom: '22%',
                                        left: '14.5%',
                                        width: '82%',
                                        fontSize: '17px',
                                        textIndent: '50.7px',
                                    }}
                                >
                                    {new Date(student.createdAt).toLocaleDateString("en-GB")}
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
