'use client'

import { useActionState, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { subjectText } from '@/utils/subjectText'
import { hasContent } from '@/utils/hasContent'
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

function SemesterSubjects({ label, html }) {
    const cellRef = useRef(null)
    const textRef = useRef(null)

    useLayoutEffect(() => {
        const cell = cellRef.current
        textRef.current.textContent = subjectText(html)
        function fit() {
            let size = 12
            cell.style.fontSize = '12px'
            while ((cell.scrollHeight > cell.clientHeight || cell.scrollWidth > cell.clientWidth) && size > 1) {
                size -= 0.5
                cell.style.fontSize = size + 'px'
            }
        }
        fit()
        document.fonts.addEventListener('loadingdone', fit)
        return () => document.fonts.removeEventListener('loadingdone', fit)
    }, [html, label])

    return (
        <div ref={cellRef} className="h-full min-h-0 min-w-0 pr-1.5 overflow-hidden leading-tight">
            <div className="font-bold">{label}</div>
            <div
                ref={textRef}
                className="ml-1.5"
                style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}
            />
        </div>
    )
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
    const grade = typeof s?.grade === 'string' ? s.grade.trim().toUpperCase() : ''
    const twoSemesters = s?.semesterCount != null
        ? s.semesterCount === 2
        : hasContent(s?.studentId?.courseId?.semTwoSubject)
    const maximum = twoSemesters ? 200 : 100
    const firstPractical = s?.semOnePracticalMarks ?? s?.semOnePracticalMraks
    const totalTheory = Number(s?.semOneTheoryMarks ?? 0) + (twoSemesters ? Number(s?.semTwoTheoryMarks ?? 0) : 0)
    const totalPractical = Number(firstPractical ?? 0) + (twoSemesters ? Number(s?.semTwoPracticalMarks ?? 0) : 0)
    const percentage = ((totalTheory + totalPractical) * 100 / (2 * maximum)).toFixed(0)
    const data = {
        photo: s?.studentId?.profileImg || '',
        name: s?.studentId?.studentName || '',
        fatherName: s?.studentId?.fatherOrGurdianName || '',
        courseName: s?.studentId?.courseId?.courseName || '',
        courseDuration: s?.studentId?.courseId?.duration || '',
        centerName: s?.studentId?.centerId?.centerName || '',
        regNo: s?.studentId?.registrationId || '',
        ascCode: s?.studentId?.centerId?.centerId || '',
        totalFixTheory: maximum,
        totalFixPractical: maximum,
        totalTheory,
        totalPractical,
        percentage: `${percentage}%`,
        grade: grade || 'N/A',
        result: !grade ? 'N/A' : grade === 'D' ? 'FAIL' : 'PASS',
        issueDate: new Date(s?.createdAt).toLocaleDateString(),
        firstSemCourse: s?.studentId?.courseId?.semOneSubject || "",
        lastSemCourse: s?.studentId?.courseId?.semTwoSubject || "",
        firstSemTheory: s?.semOneTheoryMarks ?? "",
        firstSemPractical: firstPractical ?? "",
        lastSemTheory: s?.semTwoTheoryMarks ?? "",
        lastSemPractical: s?.semTwoPracticalMarks ?? "",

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
                                        top: '10.7%',
                                        right: '16.2%',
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

                                {/* Column boundaries measured on the 794 x 1123 marksheet. */}
                                <div
                                    className="absolute grid text-black text-[12px]"
                                    style={{
                                        top: 472, bottom: 401, left: 91,
                                        gridTemplateColumns: '370px 71px 68px 65px 62px',
                                        gridTemplateRows: twoSemesters ? '1fr 1fr' : '1fr',
                                        rowGap: 6,
                                    }}
                                >
                                    {[
                                        ['Sem-I:', data.firstSemCourse, data.firstSemTheory, data.firstSemPractical],
                                        ['Sem-II:', data.lastSemCourse, data.lastSemTheory, data.lastSemPractical],
                                    ].slice(0, twoSemesters ? 2 : 1).map(([label, html, theory, practical]) => (
                                        <div key={label} className="contents">
                                            <SemesterSubjects label={label} html={html} />
                                            {[100, 100, theory, practical].map((mark, index) => (
                                                <p key={index} className="self-center text-center font-bold">{mark}</p>
                                            ))}
                                        </div>
                                    ))}
                                </div>

                                {/* Total fix theory */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '33%', right: '36.5%', fontSize: '12px' }}
                                >
                                    {data.totalFixTheory}
                                </p>

                                {/* Total fix practical */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '33%', right: '27.5%', fontSize: '12px' }}
                                >
                                    {data.totalFixPractical}
                                </p>

                                {/* Total theory */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '33%', right: '19.5%', fontSize: '12px' }}
                                >
                                    {data.totalTheory}
                                </p>

                                {/* Total practical */}
                                <p
                                    className={textBlue}
                                    style={{ bottom: '33%', right: '11.5%', fontSize: '12px' }}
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
                                    {new Date(data.issueDate).toLocaleDateString("en-GB")}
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
