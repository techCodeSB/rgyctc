"use client"
import React, { useEffect, useState } from 'react';
import { indianStatesAndUTs } from '@/utils/state';



const CenterList = () => {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(1000);
    const [totalData, setTotalData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [state, setState] = useState('')



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/center/web?page=${page}&limit=${limit}&state=${state}`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setData(res.data)
                setTotalData(res.total);
                setPage(res.page);
                setLimit(res.limit);

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [page, limit, state])


    return (
        <section className="py-15 bg-brand-lightBg">
            <div className="max-w-4xl mx-auto px-6">
                <select className='border border-gray-300 text-black rounded p-2 bg-white w-full mb-3 outline-none'
                    onChange={(e) => setState(e.target.value)}
                    value={state}
                >
                    <option value="">Choose State</option>
                    {
                        indianStatesAndUTs.map((s, _) => {
                            return (
                                <option value={s} key={_}>{s}</option>
                            )
                        })
                    }
                </select>

                {
                    loading ? (
                        Array.from({ length: 8 }).map((s, _)=>{
                            return <div key={_} className='w-full mb-4 rounded bg-gray-300 h-30 animate-pulse'></div>
                        })
                    ) : (
                        data.length > 0 ? (
                            data?.map((c, _) => {
                                return (
                                    <div key={c._id} className='w-full rounded bg-white shadow hover:shadow-md p-4 mt-2 text-gray-700'>
                                        <div className='w-full flex flex-col md:flex-row gap-3 justify-between'>
                                            <div>
                                                <p>Center Name</p>
                                                <p className='text-[13px] text-gray-500 w-67.5 uppercase'>{c.centerName}</p>
                                            </div>
                                            <div>
                                                <p>Director's Name</p>
                                                <p className='text-[13px] text-gray-500 uppercase'>{c.directorName}</p>
                                            </div>
                                            <div>
                                                <p>Center Code</p>
                                                <p className='text-[13px] text-gray-500 uppercase'>{c.centerId}</p>
                                            </div>
                                        </div>
                                        <div className='mt-2'>
                                            <p>Address</p>
                                            <p className='text-[13px] text-gray-500 max-w-2xl uppercase'>{c.address}</p>
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <div className='w-full flex justify-center'>
                                <img src={"/No-Data.svg"} alt="" className="h-70.5 mx-20" />
                            </div>
                        )
                    )
                }

            </div>
        </section>
    )
}

export default CenterList