"use client"
import { centerLoginAction } from '@/app/actions/centerLogin.action'
import React, { useActionState, useEffect, useState } from 'react'
import { MdErrorOutline } from 'react-icons/md';

const CenterLoginForm = (data) => {
    const [state, formAction, loading] = useActionState(centerLoginAction, { status: null, msg: null });
    const [showMessage, setShowMessage] = useState(false);


    useEffect(() => {
        if (state?.status === false && state?.msg) {
            setShowMessage(true);

            const timer = setTimeout(() => {
                setShowMessage(false);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [state]);

    return (
        <form action={formAction} className='mt-10'>
            {
                (showMessage && state.status === false) && (
                    <div className='text-white w-full p-2.5 text-sm rounded bg-red-400 mb-3'>
                        <MdErrorOutline className='inline text-white mr-2 -mt-1' size={25} />
                        {state.msg}
                    </div>
                )
            }

            <div className='flex flex-col text-sm'>
                <label htmlFor="centerId">Centre ID</label>
                <input
                    type="text"
                    name="centerId"
                    id="centerId"
                    className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                />
            </div>
            <div className='flex flex-col mt-5 text-sm'>
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    className='outline-none border rounded py-2 px-3 border-gray-300 focus:border-gray-600 mt-1'
                />
            </div>
            <button
                disabled={loading}
                type='submit'
                className='w-full bg-blue-500 hover:bg-blue-600 text-white rounded py-2 mt-6 mb-3 cursor-pointer'>
                Login
            </button>
        </form>
    )
}

export default CenterLoginForm;