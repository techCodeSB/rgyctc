'use client'

import { useActionState } from 'react'
import { getStudentInfo } from '@/app/actions/studentVerification.action'

const initialState = {
    success: false,
    error: null,
    student: null
}

export default function CertifiateVerificationForm() {
    const [state, formAction, pending] = useActionState(getStudentInfo, initialState)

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

            {/* STUDENT DATA */}
            {state.student && (
                <div className="text-black my-10 border border-gray-200 rounded-lg p-5 bg-white w-[90%] md:w-[50%] shadow">
                    <p className='text-blue-400 text-xs underline cursor-pointer' onClick={()=>{
                        window.location.reload();
                    }}>
                        Back
                    </p>
                    <div className='w-full'>
                        <div className="w-full flex items-center justify-between">
                            <h1 className='font-bold text-lg'>Student Info</h1>
                            <img src={state.student.profileImg} alt=""
                                className="h-20 w-20 rounded"
                            />
                        </div>
                        <table className='text-sm w-full mt-3 student_verify_table'>
                            <tbody>
                                <tr>
                                    <td>Full Name</td>
                                    <td>{state.student.studentName}</td>
                                </tr>
                                <tr>
                                    <td>Gender</td>
                                    <td className='capitalize'>{state.student.gender}</td>
                                </tr>
                                <tr>
                                    <td>Date of Birth</td>
                                    <td>{state.student.dateOfBirth.split("T")[0]}</td>
                                </tr>
                                <tr>
                                    <td>Father/Gurdian Name</td>
                                    <td>{state.student.fatherOrGurdianName}</td>
                                </tr>
                                <tr>
                                    <td>Mother Name</td>
                                    <td>{state.student.motherName || "--"}</td>
                                </tr>
                                <tr>
                                    <td>Center Name</td>
                                    <td>{state.student.centerId.centerName}</td>
                                </tr>
                                <tr>
                                    <td>Registration Id</td>
                                    <td>{state.student.registrationId}</td>
                                </tr>
                                <tr>
                                    <td>Course Name</td>
                                    <td>{state.student.courseId.courseName}</td>
                                </tr>
                                <tr>
                                    <td>Phone</td>
                                    <td>{state.student.phone}</td>
                                </tr>
                                <tr>
                                    <td>Address</td>
                                    <td>{state.student.address}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </>
    )
}