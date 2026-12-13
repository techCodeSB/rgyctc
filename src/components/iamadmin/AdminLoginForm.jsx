"use client"
import { adminLoginAction } from '@/app/actions/iamadminLogin.action'
import React, { useActionState, useEffect, useState } from 'react';
import { MdErrorOutline } from "react-icons/md";


const AdminLoginForm = () => {
    const [state, formAction, loading] = useActionState(adminLoginAction, { status: null, msg: null });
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
        <form className="space-y-5" action={formAction}>
            {
                (showMessage && state.status === false) && (
                    <div className='text-white w-full p-3 rounded bg-red-400'>
                        <MdErrorOutline className='inline text-white mr-2 -mt-1' size={25} />
                        {state.msg}
                    </div>
                )
            }

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                <input
                    name='email'
                    id="email"
                    type="email"
                    placeholder="Enter Email"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                </div>
                <input
                    name="password"
                    id="password"
                    type="password"
                    placeholder="Enter Password"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
                />
            </div>

            {/* <!-- Submit --> */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-lg hover:bg-slate-800 active:bg-slate-950 transition shadow-lg shadow-slate-900/20 cursor-pointer"
            >
                {loading ? "Checking..." : "Sign in"}
            </button>
        </form>
    )
}

export default AdminLoginForm