'use client'
import { useActionState } from 'react';
import { submitCenterRequest } from '@/app/actions/centerRequest';
import { indianStatesAndUTs } from '@/utils/state';


const inputClass = 'outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1';

export default function CenterRequestForm() {
    const [state, formAction, pending] = useActionState(submitCenterRequest, { success: false, error: null });

    return (
        <form action={formAction} className='mt-10'>
            {state.error && <p className='text-red-600 text-sm mb-4'>{state.error}</p>}
            {state.success && <p className='text-green-600 text-sm mb-4'>Request submitted successfully!</p>}

            <div className='flex flex-col text-sm'>
                <label htmlFor="centerId">Center Name*</label>
                <input type="text" name="center_name" id="centerId" required className={inputClass} />
            </div>

            <div className='flex flex-col mt-5 text-sm'>
                <label>Name of the Center Head*</label>
                <input type="text" name="center_head" required className={inputClass} />
            </div>

            <div className='flex flex-col mt-5 text-sm'>
                <label>Email Id*</label>
                <input type="email" name="email" required className={inputClass} />
            </div>

            <div className='flex flex-col mt-5 text-sm'>
                <label>Phone Number*</label>
                <input type="text" name="phone" required className={inputClass} />
            </div>

            <h1 className='mt-4 font-semibold text-sm uppercase'>Home Address</h1>
            <div className='flex flex-col mt-2 text-sm'>
                <label>Address*</label>
                <input type="text" name="home_address" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>City*</label>
                <input type="text" name="home_city" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Zip Code*</label>
                <input type="text" name="home_zip_code" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Select State*</label>
                <select name="home_state" required className={inputClass}>
                    <option value="">Select</option>
                    {
                        indianStatesAndUTs.map((s, i) => {
                            return <option value={s} key={i}>{s}</option>
                        })
                    }
                </select>
            </div>

            <h1 className='mt-4 font-semibold text-sm uppercase'>Institute Address</h1>
            <div className='flex flex-col mt-2 text-sm'>
                <label>Address*</label>
                <input type="text" name="institute_address" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>City*</label>
                <input type="text" name="institute_city" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Zip Code*</label>
                <input type="text" name="institute_zip_code" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Select State*</label>
                <select name="institute_state" required className={inputClass}>
                    <option value="">Select</option>
                    {
                        indianStatesAndUTs.map((s, i) => {
                            return <option value={s} key={s}>{s}</option>
                        })
                    }
                </select>
            </div>

            <h1 className='mt-4 font-semibold text-sm uppercase'>Upload Documents</h1>
            <div className='flex flex-col mt-2 text-sm'>
                <label>Colour Passport Size Photograph of The Head of The Institute*</label>
                <input type="file" name="head_photo" accept="image/*" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Voter Card of The Institute Head (Both Side in One Page)*</label>
                <input type="file" name="voter_card" accept="image/*,.pdf" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Pan Card of The Institute Head*</label>
                <input type="file" name="pan_card" accept="image/*,.pdf" required className={inputClass} />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label>Lince Fees Bank Deposite Copy*</label>
                <input type="file" name="bank_deposit" accept="image/*,.pdf" required className={inputClass} />
            </div>

            <div className='flex flex-col items-start gap-2 mt-10 text-sm'>
                <input type="checkbox" name="terms" id='terms' required className={inputClass} />
                <label htmlFor="terms">
                    I hereby certify that the context stated above are correct and true to my knowledge and belief and hereby confirm that our Organization / Society / Trust is free from any legal / official disputes whatsover. I accept that any facts stated above. I found incorrect will automatically result in cancellation for nominations associate. However I will have no right whatsover to fight / challenge legally against the judgment in any court of law
                </label>
            </div>

            <button type='submit' disabled={pending} className='w-30 bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer disabled:opacity-50'>
                {pending ? 'Submitting...' : 'Submit'}
            </button>
        </form>
    );
}