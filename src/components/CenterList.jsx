"use client"
import React, { useEffect, useRef, useState } from 'react';
import { indianStatesAndUTs } from '@/utils/state';



const CenterList = () => {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const limit = 10;
    const endRef = useRef(null);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(true);
    const [state, setState] = useState('')



    // Get Data
    useEffect(() => {
        const controller = new AbortController();
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/center/web?page=${page}&limit=${limit}&state=${encodeURIComponent(state)}`;
                const req = await fetch(URL, { signal: controller.signal });
                const res = await req.json();
                if (controller.signal.aborted) return;
                if (!req.ok) throw new Error(res.err);
                setData(prev => page === 1 ? res.data : [...prev, ...res.data]);
                setHasMore(res.data.length === limit && page < res.totalPages);

            } catch (err) {
                if (!controller.signal.aborted) console.error(err);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        })()
        return () => controller.abort();
    }, [page, limit, state])

    useEffect(() => {
        if (loading || !hasMore) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            
            observer.disconnect();
            setHasMore(false);
            setPage(prev => prev + 1);
        }, { rootMargin: '200px' });

        observer.observe(endRef.current);
        return () => observer.disconnect();
    }, [loading, hasMore]);


    return (
        <section className="py-15 bg-brand-lightBg">
            <div className="max-w-4xl mx-auto px-6">
                <select className='border border-gray-300 text-black rounded p-2 bg-white w-full mb-3 outline-none'
                    onChange={(e) => {
                        setData([]);
                        setPage(1);
                        setHasMore(false);
                        setLoading(true);
                        setState(e.target.value);
                    }}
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
                    loading && !data.length ? (
                        Array.from({ length: 8 }).map((s, _) => {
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

                <div ref={endRef} className="h-px" />
            </div>
        </section>
    )
}

export default CenterList
