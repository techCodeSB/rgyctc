"use client"
import { subjectText } from '@/utils/subjectText';
import React, { useActionState, useEffect, useState } from 'react';
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { examFormAction } from '@/app/actions/examMarksForm.action';
import { MdErrorOutline } from 'react-icons/md';
import Select from 'react-select';
import { hasContent } from '@/utils/hasContent';


const EditCenterProfileForm = ({ student }) => {
	const [state, formAction, loading] = useActionState(async (previous, formData) => {
		const result = await examFormAction(previous, formData);
		if (result.status === true) selectStudent('');
		return result;
	}, { status: null, msg: "" });
	const [dismissed, setDismissed] = useState(null);
	const showMessage = state.status !== null && state !== dismissed;
	const [selectedStudent, setSelectedStudent] = useState('');
	const [courseName, setCourseName] = useState('');
	const [firstSemSubject, setFirstSemSubject] = useState('');
	const [secondSubject, setSecondSemSubject] = useState('');

	function selectStudent(id) {
		setCourseName('');
		setFirstSemSubject('');
		setSecondSemSubject('');
		setSelectedStudent(id);
	}

	useEffect(() => {
		if (state?.status !== null) {
			const timer = setTimeout(() => {
				setDismissed(state);
			}, 3000);

			return () => clearTimeout(timer);
		}
	}, [state]);

	// Get Course name by student Id;
	useEffect(() => {
		if (!selectedStudent) return
		const controller = new AbortController();
		(async () => {
			try {
				const url = "/api/student/" + selectedStudent;
				const req = await fetch(url, { signal: controller.signal });
				const res = await req.json();

				setCourseName(res.data.courseId.courseName);
				setFirstSemSubject(res.data.courseId.semOneSubject);
				setSecondSemSubject(res.data.courseId.semTwoSubject);
			} catch (err) {
				if (controller.signal.aborted) return;
				alert("Course not fetched, Something went wrong!");
			}
		})()
		return () => controller.abort();
	}, [selectedStudent])


	return (
		<form onSubmit={(event) => {
			event.preventDefault();
			const data = new FormData(event.currentTarget);
			React.startTransition(() => formAction(data));
		}}>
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
							isDisabled={loading}
							isClearable
							value={student
								.map(v => ({ label: v.studentName, value: v._id }))
								.find(v => v.value === selectedStudent) || null
							}
							onChange={(v) => {
								if (selectedStudent === v?.value) return;
								selectStudent(v?.value || "");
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

				{
					firstSemSubject && hasContent(firstSemSubject) && (
						<>
							<div className='text-black'>
								<h1>Semester 1 Subject</h1>
								<p className="w-full rounded bg-gray-100 p-2 text-xs whitespace-pre-line [overflow-wrap:anywhere]">
									{subjectText(firstSemSubject)}
								</p>
							</div>
							<div className="w-full flex items-center flex-col md:flex-row gap-4">
								<Field
									label="Theory Marks *"
									className="w-full"
									type="number" min={0} max={100} step={1} required
									name={"semOneTheoryMarks"}
								/>
								<Field label="Practical Marks *"
									className="w-full"
									type="number" min={0} max={100} step={1} required
									name={'semOnePracticalMarks'}
								/>
							</div>
						</>
					)
				}

				{
					secondSubject && hasContent(secondSubject) && (
						<>
							<div className='text-black'>
								<h1>Semester 2 Subject</h1>
								<p className="w-full rounded bg-gray-100 p-2 text-xs whitespace-pre-line [overflow-wrap:anywhere]">
									{subjectText(secondSubject)}
								</p>
							</div>
							<div className="w-full flex items-center flex-col md:flex-row gap-4">
								<Field
									label="Theory Marks *"
									className="w-full"
									type="number" min={0} max={100} step={1} required
									name={"semTwoTheoryMarks"}
								/>
								<Field label="Practical Marks *"
									className="w-full"
									type="number" min={0} max={100} step={1} required
									name={'semTwoPracticalMarks'}
								/>
							</div>
						</>
					)
				}
			</Section>


			<div className="flex justify-end pt-2">
				<button
					disabled={loading || !hasContent(firstSemSubject)}
					className="flex cursor-pointer items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow transition"
					type='submit'
				>
					<FaSave size={14} /> {loading ? "Saving..." : "Save Changes"}
				</button>
			</div>
		</form>
	)
}

export default EditCenterProfileForm;
