'use client'
import { useActionState } from 'react';
import { submitFranchiseRequest } from '@/app/actions/centerFrachise';
import { indianStatesAndUTs } from '@/utils/state';


const inputClass = 'outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1';

export default function CenterFranchiseForm() {
    const [state, formAction, pending] = useActionState(submitFranchiseRequest, { success: false, error: null });

    return (
        <form action={formAction} className='mt-10'>
            {state.error && <p className='text-red-600 text-sm mb-4'>{state.error}</p>}
            {state.success && <p className='text-green-600 text-sm mb-4'>Request submitted successfully!</p>}

            <div className='flex flex-col text-sm'>
                <label htmlFor="centerId">Name*</label>
                <input type="text" name="name" id="centerId" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Email Id*</label>
                <input type="email" name="email" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Phone Number*</label>
                <input type="text" name="phone" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>City*</label>
                <input type="text" name="city" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Select State*</label>
                <select name="home_state" required className={inputClass}>
                    <option value="">Select</option>
                    {
                        indianStatesAndUTs.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))
                    }
                </select>
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Subject*</label>
                <input type="text" name="subject" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Message*</label>
                <textarea name="message" required className={inputClass}></textarea>
            </div>

            <button type='submit' disabled={pending} className='w-30 bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer disabled:opacity-50'>
                {pending ? 'Submitting...' : 'Submit'}
            </button>
        </form>
    );
}