"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { changeCenterPassword } from '@/app/actions/changeCenterPassword.action';
import { MdErrorOutline } from 'react-icons/md';

const ChangeCenterPassword = () => {
	const [state, formAction, loading] = useActionState(changeCenterPassword, { status: null, msg: "" });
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
			<Section title="Change Passwrod">
				<Field
					label="Current Password *"
					type="password"
					className="w-full"
					name={"currentPassword"}
				/>
				<Field
					label="New Password *"
					type="password"
					className="w-full"
					name={"newPassword"}
				/>
				<Field
					label="Confirm Password *"
					type="password"
					className="w-full"
					name={"confirmPassword"}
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

export default ChangeCenterPassword;