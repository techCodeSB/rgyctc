import React from 'react'

const Login = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 px-4">

            <div className="w-full max-w-md">
                <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 sm:p-10">

                    {/* <!-- Logo / Header --> */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center mb-4">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
                        <p className="text-sm text-slate-500 mt-1">Sign in to access your dashboard</p>
                    </div>

                    <form className="space-y-5">
                        {/* <!-- Email --> */}
                        <div>
                            <label for="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                            <input
                                id="email"
                                type="email"
                                required
                                placeholder="Enter Email"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
                            />
                        </div>

                        {/* <!-- Password --> */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label for="password" className="block text-sm font-medium text-slate-700">Password</label>
                            </div>
                            <input
                                id="password"
                                type="password"
                                required
                                placeholder="Enter Password"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
                            />
                        </div>

                        {/* <!-- Submit --> */}
                        <button
                            type="submit"
                            className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-lg hover:bg-slate-800 active:bg-slate-950 transition shadow-lg shadow-slate-900/20 cursor-pointer"
                        >
                            Sign in
                        </button>
                    </form>
                </div>
            </div>
        </div>

    )
}

export default Login