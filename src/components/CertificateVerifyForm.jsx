'use client'

import { useActionState, useRef, useState } from 'react'
import { toJpeg } from 'html-to-image'
import { getStudentInfo } from '@/app/actions/studentVerification.action';

const initialState = {
    success: false,
    error: null,
    student: null
}

export default function CertifiateVerificationForm() {
    const [state, formAction, pending] = useActionState(getStudentInfo, initialState)
    const certificateRef = useRef(null)
    const [downloading, setDownloading] = useState(false)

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
            width: 1123,
            height: 794,
            style: {
                margin: '0',
                transform: 'none',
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

    return (
        <>
            {
                !state?.student && (
                    <div className="bg-gray-50 border hidden border-gray-200 shadow-lg rounded p-5 text-gray-800 my-20 w-100">
                        <h1 className="underline text-center text-xl font-bold">
                            Certificate Verification
                        </h1>
                        <form action={formAction} className="mt-10">
                            <div className="flex flex-col text-sm">
                                <label htmlFor="regId">
                                    Registration Id
                                </label>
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
                            <p className="text-red-500 mt-4 text-center">
                                {state.error}
                            </p>
                        )}
                    </div>
                )
            }

            {/* Certificate (ref yahan lagaya hai) */}
            <div
                ref={certificateRef}
                className={`relative mx-auto w-full`}
                style={{ maxWidth: "1123px", aspectRatio: "297 / 210" }}
            >
                <img
                    src="./certificate.jpeg"
                    alt="Certificate"
                    className="w-full h-full object-cover"
                />

                <img
                    src="./uploads/1790093206419-mvr8nye691k.jpeg"
                    alt=""
                    className="absolute object-cover"
                    style={{
                        top: "9%",
                        right: "16%",
                        width: "11%",
                        height: "16%"
                    }}
                />

                {/* Student reg no. */}
                <p
                    className="absolute text-right font-bold text-blue-950"
                    style={{
                        top: "29.5%",
                        right: "8%",
                        fontSize: '18px'
                    }}
                >RGYCTC103-101</p>

                {/* Details */}
                <div
                    className="absolute  text-blue-950 text-justify"
                    style={{
                        top: "39.5%",
                        left: "10%",
                        fontSize: '17px',
                        width: "82%",
                        textIndent: "50.7px",
                    }}
                >
                    This is certify that GORACHAND MAITY, S/O NISHIKANTA MAITY, has been Successfully Completed 12th Months Course <span className='uppercase font-bold'>ADCA (ADVANCE DIPLOMA IN COMPUTER APPLICATION)</span> during the period of 01-AUG-2025 to 31-jul-2026 conduct by RAJEEV GANDHI YOUTH COMPUTER TRAINING CENTER and obtained the grade "A+" in recognigation of his/her success this Certificate.

                    <p
                        className="mt-6"
                        style={{
                            fontSize: "17px",
                            textIndent: "50.7px",
                        }}
                    >
                        Authorized Study Center: <span className='uppercase font-bold'>RAJEEV GANDHI YOUTH COMPUTER TRAINING CENTER (RGYCTC-130)</span>, Resides at - Tarekeswar, Hoogly,WB,INDIA
                    </p>
                </div>

                {/* Certificate No */}
                <p
                    className="absolute font-bold text-blue-950 text-justify"
                    style={{
                        bottom: "18%",
                        left: "14.5%",
                        width: "82%",
                        fontSize: "17px",
                        textIndent: "50.7px",
                    }}
                >
                    123466789
                </p>

                {/* Date of issue */}
                <p
                    className="absolute font-bold text-blue-950 text-justify"
                    style={{
                        bottom: "22%",
                        left: "14.5%",
                        width: "82%",
                        fontSize: "17px",
                        textIndent: "50.7px",
                    }}
                >
                    15/08/2026
                </p>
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
    )
}