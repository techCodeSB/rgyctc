"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSave } from 'react-icons/fa';
import Field from './admin/Field';
import Section from './admin/Section';
import { examFormAction } from '@/app/actions/examMarksForm.action';
import { MdErrorOutline } from 'react-icons/md';
import Select from 'react-select'

const EditCenterProfileForm = ({ data, student }) => {
	const [state, formAction, loading] = useActionState(examFormAction, { status: null, msg: "" });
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
			<Section title="Exam Marks">
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<div className='w-full'>
						<p className="block text-sm font-medium text-slate-700 mb-1">Select Student *</p>
						<Select
							options={student.map(v => ({ label: v.studentName, value: v._id }))}
							className="w-full focus:border-violet-700 rounded  px-3 py-2 text-sm text-slate-700 outline-none"
							name='studentId'
							isClearable
						/>
					</div>
					<Field
						label="Theory Marks *"
						className="w-full"
						name={"theoryMarks"}
					/>
					<Field label="Practical Marks *"
						className="w-full"
						name={'practicalMarks'}
					/>
					<Field label="Grade *"
						className="w-full"
						name={'grade'}
					/>
				</div>
			</Section>


			<div className="flex justify-end pt-2">
				<button
					disabled={loading}
					className="flex cursor-pointer items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow transition"
					type='submit'
				>
					<FaSave size={14} /> {loading ? "Saveing..." : "Save Changes"}
				</button>
			</div>
		</form>
	)
}

export default EditCenterProfileForm;