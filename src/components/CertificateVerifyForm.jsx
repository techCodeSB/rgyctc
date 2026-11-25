'use client'

import { useActionState, useRef, useState } from 'react'
import { toJpeg } from 'html-to-image'
import { getCertificateInfo } from '@/app/actions/getCertificateInfo.action';

const initialState = {
    success: false,
    error: null,
    student: null
}

export default function CertifiateVerificationForm() {
    const [state, formAction, pending] = useActionState(getCertificateInfo, initialState)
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

    function getCourseDuration(admissionDate, duration) {
        const start = new Date(admissionDate);

        // "2 months" -> 2, "months"
        const [value, unit] = duration.toLowerCase().split(" ");
        const num = parseInt(value);

        const end = new Date(start);

        if (unit.startsWith("month")) {
            end.setUTCMonth(end.getUTCMonth() + num);
        } else if (unit.startsWith("year")) {
            end.setUTCFullYear(end.getUTCFullYear() + num);
        } else if (unit.startsWith("week")) {
            end.setUTCDate(end.getUTCDate() + num * 7);
        } else if (unit.startsWith("day")) {
            end.setUTCDate(end.getUTCDate() + num);
        }

        // end date = last day of course (ek din pehle)
        end.setUTCDate(end.getUTCDate() - 1);

        const format = (d) => {
            const day = String(d.getUTCDate()).padStart(2, "0");
            const month = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();
            return `${day}-${month}-${d.getUTCFullYear()}`;
        };

        return `${format(start)} to ${format(end)}`;
    }

    return (
        <>
            {
                !state?.student && (
                    <div className="bg-gray-50 border border-gray-200 shadow-lg rounded p-5 text-gray-800 my-20 w-100">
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


            {
                state?.student && (
                    <>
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
                                src={state?.student.studentId.profileImg}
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
                            >{state?.student.studentId.registrationId}</p>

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
                                This is certify that {state?.student.studentId.studentName}, {state?.student.studentId.gender === "male" ? "S/O" : "D/O"} {state?.student.studentId.fatherOrGurdianName}, has been Successfully Completed {state?.student.studentId.courseId.duration} Course <span className='uppercase font-bold'>{state?.student.studentId.courseId.courseName}</span> during the period of {getCourseDuration(state?.student.studentId.addmissionDate, state?.student.studentId.courseId.duration)} conduct by RAJEEV GANDHI YOUTH COMPUTER TRAINING CENTER and obtained the grade "{state?.student.grade}" in recognigation of his/her success this Certificate.

                                <p
                                    className="mt-6"
                                    style={{
                                        fontSize: "17px",
                                        textIndent: "50.7px",
                                    }}
                                >
                                    Authorized Study Center: <span className='uppercase font-bold'>{state?.student.studentId.centerId.centerName}</span>, Resides at - {state?.student.studentId.centerId.address}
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
                                {state?.student.certificateNumber}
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
                                {new Date(state?.student.createdAt).toLocaleDateString()}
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
        </>
    )
}