'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const INITIAL_FORM = {
    name: '',
    phone: '',
    email: '',
    dateOfEvent: '',
    noOfGuest: '',
    locationOfEvent: '',
};

export default function PartyOrderForm() {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('/api/gsheet_bulk', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Could not submit your party order inquiry.');
            }

            setFormData(INITIAL_FORM);
            setStatus({
                type: 'success',
                message:
                    'Thank you! Your party order inquiry has been sent. Our team will reach out shortly.',
            });
        } catch (error) {
            setStatus({
                type: 'error',
                message:
                    error.message ||
                    'Something went wrong while sending your inquiry. Please try calling +91 96000 52742.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Inquiry Form Card */}
            <div
                id="party-inquiry-form"
                className="rounded-3xl border border-blushtint bg-white p-6 shadow-md sm:p-8 lg:col-span-7"
            >
                <div className="mb-6 border-b border-blushtint pb-4">
                    <p className="text-xs font-bold tracking-widest text-darkcoral uppercase">
                        Event Inquiry
                    </p>
                    <h2
                        id="party-form-heading"
                        className="mt-1 text-xl font-bold text-charcoal sm:text-2xl"
                    >
                        Tell Us About Your Gathering
                    </h2>
                    <p className="mt-1 text-xs text-forestgreen sm:text-sm">
                        Share your event date, guest count, and delivery spot in Chennai so
                        we can plan portions and menu options.
                    </p>
                </div>

                {status.message && (
                    <div
                        role="status"
                        className={`mb-6 rounded-2xl border p-4 text-sm font-medium ${status.type === 'success'
                                ? 'border-sagegreen/50 bg-sagegreen/20 text-charcoal'
                                : 'border-darkcoral/40 bg-blushtint text-darkcoral'
                            }`}
                    >
                        {status.message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/65 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                WhatsApp Number
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                placeholder="Your WhatsApp Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/65 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="Enter your Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/65 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="dateOfEvent"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                Date of Event
                            </label>
                            <input
                                type="date"
                                id="dateOfEvent"
                                name="dateOfEvent"
                                required
                                value={formData.dateOfEvent}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="noOfGuest"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                Approx. No. of Guests
                            </label>
                            <input
                                type="number"
                                min="1"
                                id="noOfGuest"
                                name="noOfGuest"
                                required
                                placeholder="e.g., 25 or 50"
                                value={formData.noOfGuest}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/65 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="locationOfEvent"
                                className="mb-1.5 block text-xs font-bold tracking-wide text-charcoal uppercase"
                            >
                                Location of Event
                            </label>
                            <input
                                type="text"
                                id="locationOfEvent"
                                name="locationOfEvent"
                                required
                                placeholder="Area / Venue in Chennai"
                                value={formData.locationOfEvent}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-forestgreen/25 bg-warmcream/45 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/65 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-darkcoral px-7 py-3.5 text-sm font-bold text-warmcream shadow-sm transition hover:bg-decorativecoral disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {submitting ? 'Sending Request...' : 'Get Call Back'}
                    </button>
                </form>
            </div>

            {/* Right: Catering Highlights & Shortcuts */}
            <aside className="space-y-6 lg:col-span-5">
                <div className="rounded-3xl border border-blushtint bg-blushtint/50 p-6 shadow-xs sm:p-7">
                    <span className="inline-block rounded-full bg-sagegreen/25 px-3 py-1 text-xs font-bold text-charcoal">
                        Homemade Event Care
                    </span>
                    <h2 className="mt-3 text-lg font-bold text-charcoal sm:text-xl">
                        What We Prepare for Gatherings
                    </h2>
                    <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-forestgreen sm:text-sm">
                        <li>
                            • <strong className="text-charcoal">Signature Mains:</strong>{' '}
                            Biriyanis, mandis, gravies, and homestyle veg &amp; non-veg
                            combos cooked fresh.
                        </li>
                        <li>
                            • <strong className="text-charcoal">Sweet Finishers:</strong>{' '}
                            Freshly made halwas—Gajar, Badam, Kaju, Pistachio, Bread, and
                            Beetroot.
                        </li>
                        <li>
                            • <strong className="text-charcoal">Advance Planning:</strong> Book
                            ahead so quantities and spice profiles match your guests.
                        </li>
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-blushtint pt-5">
                        <Link
                            href="/halwa-corner"
                            className="inline-flex items-center justify-center rounded-full bg-charcoal px-4 py-2 text-xs font-bold text-warmcream transition hover:bg-charcoal/90"
                        >
                            Explore Halwa Corner
                        </Link>
                        <Link
                            href="/todays-menu-update"
                            className="inline-flex items-center justify-center rounded-full border border-darkcoral/30 bg-white px-4 py-2 text-xs font-bold text-charcoal transition hover:bg-warmcream"
                        >
                            Today&apos;s Hot Meal
                        </Link>
                    </div>
                </div>
            </aside>
        </div>
    );
}