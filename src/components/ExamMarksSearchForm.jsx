"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa';
import Section from './iamadmin/Section';
import { examMarskSearchFormAction } from '@/app/actions/examMarksSearchForm.action';
import { MdErrorOutline } from 'react-icons/md';
import Select from 'react-select'

const ExmaMarksSearchForm = ({ student }) => {
	const [state, formAction, loading] = useActionState(examMarskSearchFormAction, { status: null, msg: "" });
	const [showMessage, setShowMessage] = useState(false);


	useEffect(() => {
		if (state?.status !== null) {
			setShowMessage(true);

			const timer = setTimeout(() => {
				setShowMessage(false);
			}, 3000);

			return () => clearTimeout(timer);
		}
	}, [state]);


	return (
		<form action={formAction}>
			{
				(showMessage) && (
					<div className={`warning ${state.status ? 'warning-teal' : 'warning-orange'}`}>
						<MdErrorOutline className='inline mr-2 -mt-1' size={25} />
						{state.msg}
					</div>
				)
			}
			<Section title="Search Marsks">
				<div className="w-full flex items-center flex-col md:flex-row">
					<div className='w-full'>
						<p className="block text-sm font-medium text-slate-700 mb-1">Select Student *</p>
						<Select
							options={student.map(v => ({ label: v.studentName, value: v._id }))}
							className="w-full focus:border-violet-700 rounded  px-3 py-2 text-sm text-slate-700 outline-none"
							name='studentId'
							isClearable
						/>
					</div>
					<button
						disabled={loading}
						className="mt-6 flex cursor-pointer items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-3 py-2 rounded-lg shadow transition"
						type='submit'
					>
						<FaSearch size={14} /> {loading ? "Searching..." : "Search"}
					</button>
				</div>
			</Section>

			{
				state.data && (
					<table className="w-full text-sm text-black! border-collapse border mt-4 border-gray-200 rounded!">
						<tbody className="divide-y divide-gray-200">
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Student Name</td>
								<td className="py-2.5 px-3">{state.data.studentId.studentName}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">First Semester Theory Marks</td>
								<td className="py-2.5 px-3">{state.data.semOneTheoryMarks}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">First Semester Practical Marks</td>
								<td className="py-2.5 px-3">{state.data.semOnePracticalMraks}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Last Semester Theory Marks</td>
								<td className="py-2.5 px-3">{state.data.semTwoTheoryMarks}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Last Semester Practical Marks</td>
								<td className="py-2.5 px-3">{state.data.semTwoPracticalMarks}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Grade</td>
								<td className="py-2.5 px-3">{state.data.grade}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Certificate No.</td>
								<td className="py-2.5 px-3">{state.data.certificateNumber}</td>
							</tr>
							<tr className="even:bg-gray-50">
								<td className="py-2.5 px-3 font-medium text-gray-500 w-1/3">Admin Approve</td>
								<td className="py-2.5 px-3">{state.data.status?"Approve":"Pending"}</td>
							</tr>
						</tbody>
					</table>
				)
			}
		</form>
	)
}

export default ExmaMarksSearchForm;