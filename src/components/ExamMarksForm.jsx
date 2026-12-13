"use client"
import React, { useActionState, useEffect, useState } from 'react';
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { examFormAction } from '@/app/actions/examMarksForm.action';
import { MdErrorOutline } from 'react-icons/md';
import Select from 'react-select';


const EditCenterProfileForm = ({ student }) => {
	const [state, formAction, loading] = useActionState(examFormAction, { status: null, msg: "" });
	const [showMessage, setShowMessage] = useState(false);
	const [selectedStudent, setSelectedStudent] = useState('');
	const [courseName, setCourseName] = useState('');
	const [firstSemSubject, setFirstSemSubject] = useState('');
	const [secondSebject, setSecondSemSubject] = useState('');


	useEffect(() => {
		if (state?.status !== null) {
			setShowMessage(true);

			const timer = setTimeout(() => {
				setShowMessage(false);
			}, 3000);

			return () => clearTimeout(timer);
		}
	}, [state]);

	// Get Course name by student Id;
	useEffect(()=>{
		if(!selectedStudent) return
		(async()=>{
			try{
				const url = "/api/student/"+selectedStudent;
				const req = await fetch(url);
				const res = await req.json();

				setCourseName(res.data.courseId.courseName);
				setFirstSemSubject(res.data.courseId.semOneSubject);
				setSecondSemSubject(res.data.courseId.semTwoSubject);
			}catch(err){
				alert("Course not fetched, Something went wrong!");
			}
		})()
	},[selectedStudent])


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
							value={student
								.map(v => ({ label: v.studentName, value: v._id }))
								.find(v => v.value === selectedStudent) || null
							}
							onChange={(v) => {
								setSelectedStudent(v?.value || "");
							}}
						/>
					</div>
					<div className='w-full'>
						<p className="block text-sm font-medium text-slate-700 mb-1">Course</p>
						<input
							type="text"
							value={courseName}
							disabled
							className="w-full focus:border-violet-700 rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none"
						/>
					</div>
				</div>
				<div className='text-black'>
					<h1>Semester 1 Subject</h1>
					<p className='text-xs w-full bg-gray-100 rounded p-2'>{firstSemSubject}</p>
				</div>
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Theory Marks *"
						className="w-full"
						name={"semOneTheoryMarks"}
					/>
					<Field label="Practical Marks *"
						className="w-full"
						name={'semOnePracticalMraks'}
					/>
				</div>

				<div className='text-black'>
					<h1>Semester 2 Subject</h1>
					<p className='text-xs w-full bg-gray-100 rounded p-2'>{secondSebject}</p>
				</div>
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Theory Marks *"
						className="w-full"
						name={"semTwoTheoryMarks"}
					/>
					<Field label="Practical Marks *"
						className="w-full"
						name={'semTwoPracticalMarks'}
					/>
				</div>
			</Section>


			<div className="flex justify-end pt-2">
				<button
					disabled={loading}
					className="flex cursor-pointer items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow transition"
					type='submit'
				>
					<FaSave size={14} /> {loading ? "Saveing..." : "Save Changes"}
				</button>
			</div>
		</form>
	)
}

export default EditCenterProfileForm;