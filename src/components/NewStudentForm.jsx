"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { addStudentAction } from '@/app/actions/newStudentAdmissionForm.action';
import { MdErrorOutline } from 'react-icons/md';

const EditCenterProfileForm = () => {
	const [state, formAction, loading] = useActionState(addStudentAction, { status: null, msg: "" });
	const [showMessage, setShowMessage] = useState(false);
	const [categories, setCategories] = useState([]);
	const [courses, setCourses] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState(null)


	// Get Centers, Categories
	useEffect(() => {
		(async () => {
			try {
				const [catRes] = await Promise.all([
					fetch("/api/course-category").then(r => r.json()),
				]);
				setCategories(catRes.data || []);
			} catch (err) {
				toast("Something went wrong loading options", "error");
			}
		})();
	}, []);

	// Get Course by Course Category
	useEffect(() => {
		if (!selectedCategory) return;
		(async () => {
			try {
				const courseRes = await fetch(`/api/course?category=${selectedCategory}&limit=500000`).then(r => r.json());
				setCourses(courseRes.data || []);
			} catch (err) {
				toast("Something went wrong loading options", "error");
			}
		})();
	}, [selectedCategory]);

	useEffect(() => {
		if (state?.status !== null) {
			setShowMessage(true);

			const timer = setTimeout(() => {
				setShowMessage(false);
			}, 10000);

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
			<Section title="New Admission">
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<div className="w-full">
						<label className="block text-sm font-medium text-slate-700 mb-1">Course Category *</label>
						<select name='course_category'
							value={selectedCategory}
							onChange={(e) => setSelectedCategory(e.target.value)}
							className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
							<option value="">Select</option>
							{categories.map(c => <option key={c._id} value={c._id}>{c.categoryName}</option>)}
						</select>
					</div>
					<div className="w-full">
						<label className="block text-sm font-medium text-slate-700 mb-1">Course *</label>
						<select name='course'
							className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
							<option value="">Select</option>
							{courses.map(c => <option key={c._id} value={c._id}>{c.courseName}</option>)}
						</select>
					</div>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Student Name *"
						className="w-full"
						name={"studentName"}
					/>
					<Field label="Date of Birth *"
						type='date'
						className="w-full"
						name={'dateOfBirth'}
					/>
				</div>
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<div className="w-full">
						<label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
						<select name='gender'
							className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
							<option value="">Select</option>
							<option value="male">Male</option>
							<option value="female">Female</option>
							<option value="other">Other</option>
						</select>
					</div>
					<Field
						label="Father Name / Guardian Name *"
						className="w-full"
						name={"fatherName"}
					/>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Mother Name"
						className="w-full"
						name={'motherName'}
					/>
					<Field
						label="Husband Name"
						className="w-full"
						name={"husbandName"}
					/>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Session *"
						className="w-full"
						name={'session'}
					/>
					<Field
						label="Admission Date"
						type='date'
						className="w-full"
						name={"admissionDate"}
					/>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Phone Number *"
						className="w-full"
						name={'phone'}
					/>
					<Field
						label="Adhar Number *"
						className="w-full"
						name={"adharNumber"}
					/>
					<Field
						label="Profile Image * (Max 200 KB)"
						onChange={({ target }) => {
							const tooLarge = target.files?.[0]?.size > 200 * 1024;
							target.setCustomValidity(tooLarge ? "Image must be 200 KB or smaller." : "");
							if (tooLarge) target.reportValidity();
						}}
						type='file'
						className="w-full"
						name={"profileImg"}
					/>
				</div>
				<Field
					label="Address *"
					textarea={true}
					name={"address"}
				/>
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
