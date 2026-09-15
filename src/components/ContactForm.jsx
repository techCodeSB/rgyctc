"use client"

import React, { useState } from 'react'
import { useToast } from './toast';

const ContactForm = () => {
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [form, setForm] = useState({
        name: "", email: "", subject: "", message: ""
    })

    const handleContact = async () => {
        try {
            if ([form.name, form.email, form.subject, form.message].some(f => !f || f === "")) {
                return alert("All fields are required");
            }

            setLoading(true);
            const URL = "/api/contact/send-email";
            const req = await fetch(URL, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });
            const res = await req.json();
            if (req.status !== 200) {
                return toast(res.err || "error", "error");
            }

            toast(res.msg || "Contact send successfully", "success");

            setForm({
                name: "", email: "", subject: "", message: ""
            })
            
            return;

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    }

    return (

        <div id="contact-form" className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="input-wrapper space-y-1.5">
                    <label htmlFor="form-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500">Name <span className="text-red-500">*</span></label>

                    <input type="text"
                        id="form-name"
                        placeholder="Your full name"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:bg-white transition-all outline-none text-black"
                        onChange={(e) => { setForm({ ...form, name: e.target.value }) }}
                        value={form.name}
                    />
                </div>
                <div className="input-wrapper space-y-1.5">
                    <label htmlFor="form-email" className="block text-xs font-bold uppercase tracking-wider text-slate-500">Email Address <span className="text-red-500">*</span></label>
                    <input type="email"
                        id="form-email"
                        placeholder="Your email address"
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:bg-white transition-all outline-none text-black"
                        onChange={(e) => { setForm({ ...form, email: e.target.value }) }}
                        value={form.email}
                    />
                </div>
            </div>
            <div className="space-y-1.5">
                <label htmlFor="form-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-500">Subject</label>
                <input type="text"
                    id="form-subject"
                    placeholder="Topic of enquiry"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:bg-white transition-all outline-none text-black"
                    onChange={(e) => { setForm({ ...form, subject: e.target.value }) }}
                    value={form.subject}
                />
            </div>
            <div className="input-wrapper space-y-1.5">
                <label htmlFor="form-message" className="block text-xs font-bold uppercase tracking-wider text-slate-500">Your Message <span className="text-red-500">*</span></label>
                <textarea id="form-message" rows="5"
                    placeholder="How can we help you?"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:bg-white transition-all outline-none text-black resize-none"
                    onChange={(e) => { setForm({ ...form, message: e.target.value }) }}
                >{form.message}</textarea>
            </div>

            <button onClick={loading ? null : handleContact} type="submit"
                className="bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold font-heading uppercase text-xs tracking-wider px-8 py-4 rounded-full transition-colors inline-block shadow-md">
                {loading ? "Sending..." : "Send Message"}
            </button>
        </div>
    )
}

export default ContactForm