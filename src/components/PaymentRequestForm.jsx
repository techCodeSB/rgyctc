"use client"
import React, { useActionState, useEffect, useState } from 'react'
import { FaSave } from 'react-icons/fa';
import Field from './iamadmin/Field';
import Section from './iamadmin/Section';
import { addPaymentRequestAction } from '@/app/actions/paymentRequestForm.action';
import { MdErrorOutline } from 'react-icons/md';

const EditCenterProfileForm = () => {
	const [state, formAction, loading] = useActionState(addPaymentRequestAction, { status: null, msg: "" });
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
			<Section title="Payment Request">
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Bank Name *"
						className="w-full"
						name={"bankName"}
					/>
					<div className="w-full">
						<label className="block text-sm font-medium text-slate-700 mb-1">Transfer Type *</label>
						<select name='transferType'
							className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
							<option value="">Select</option>
							<option className='neft'>NEFT</option>
							<option className='cash_deposit'>Cash Deposit</option>
							<option className='cheque '>Cheque</option>
							<option className='upi'>UPI</option>
						</select>
					</div>
				</div>
				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Amount *"
						className="w-full"
						name={"amount"}
						type='number'
					/>
					<Field
						label="Deposit Date *"
						className="w-full"
						name={"depositDate"}
						type='date'
					/>
				</div>

				<div className="w-full flex items-center flex-col md:flex-row gap-4">
					<Field
						label="Receipt Image * (Max 500 KB)"
						onChange={({ target }) => {
							const tooLarge = target.files?.[0]?.size > 500 * 1024;
							target.setCustomValidity(tooLarge ? "Receipt image must be 500 KB or smaller." : "");
							if (tooLarge) target.reportValidity();
						}}
						className="w-full"
						name={'receiptImg'}
						type="file"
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
