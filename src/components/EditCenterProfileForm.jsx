"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { indianStatesAndUTs } from "@/utils/state";
import { editCenterFormAction } from '@/app/actions/editCenterForm.action';
import { MdErrorOutline } from 'react-icons/md';

const EditCenterProfileForm = ({ data }) => {
	const [state, formAction, loading] = useActionState(editCenterFormAction, { status: null, msg: "" });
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
			<Section title="Edit Center">
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Center Name *"
						className="w-full"
						name={"centerName"}
						defaultValue={data.centerName}
					/>
					<Field label="Director Name *"
						className="w-full"
						name={'directorName'}
						defaultValue={data.directorName}
					/>
				</div>
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Email *"
						className="w-full"
						name={"email"}
						defaultValue={data.email}
					/>
					<Field
						label="Phone *"
						className="w-full"
						name={"phone"}
						defaultValue={data.phone}
					/>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Institute City *"
						className="w-full"
						name={'city'}
						defaultValue={data.city}
					/>
					<Field
						label="Institute Pin Code *"
						className="w-full"
						name={"pinCode"}
						defaultValue={data.pinCode}
					/>
					<div className="w-full">
						<label className="block text-sm font-medium text-slate-700 mb-1">State*</label>
						<select
							className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none resize-none"
							name='state'
							defaultValue={data.state}
						>
							<option value="">Select</option>
							{
								indianStatesAndUTs.map((s, i) => {
									return <option value={s} key={i}>{s}</option>
								})
							}
						</select>
					</div>
				</div>
				<Field
					label="Institute Address *"
					textarea={true}
					defaultValue={data.address}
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