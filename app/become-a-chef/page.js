'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Cta from '../../components/cta';
import Footer from '../../components/footer';

const INITIAL_STATE = {
    name: '',
    email: '',
    phone: '',
    location: '',
    dailyorbulk: '',
    menusICook: '',
    message: '',
};

const inputClass =
    'w-full rounded-xl border border-forestgreen/25 bg-warmcream px-3.5 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 transition focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30';

const labelClass =
    'mb-1.5 block text-xs font-bold uppercase tracking-wide text-charcoal';

export default function BecomeAChefPage() {
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFeedback(null);

        try {
            const res = await fetch('/api/gsheet_becomeachef', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    Timestamp: new Date().toISOString(),
                }),
            });

            const contentType = res.headers.get('content-type') || '';
            const data = contentType.includes('application/json')
                ? await res.json()
                : { message: `Server returned status ${res.status} (non-JSON response).` };

            if (!res.ok) {
                throw new Error(data.message || 'Could not submit your kitchen partner application.');
            }

            setFeedback({
                type: 'success',
                text: `Application received! Reference #${data.refNo || 'CHEF'} has been submitted to our team.`,
            });
            setFormData(INITIAL_STATE);
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err.message || 'Failed to send application. Please try again.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main className="mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 lg:px-8">
                {/* Header */}
                <header className="mb-8 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-darkcoral">
                        Kitchen Partner Application • Chennai
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl">
                        Join Our Home-Chef Network
                    </h1>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-forestgreen sm:text-base">
                        Share your specialty dishes and availability in Chennai. Partner with{' '}
                        <Link href="/" className="font-semibold text-darkcoral underline">
                            Assafa Delicacy
                        </Link>{' '}
                        for daily home meals,{' '}
                        <Link href="/meal-subscription" className="font-semibold text-darkcoral underline">
                            meal subscriptions
                        </Link>
                        , or{' '}
                        <Link href="/party-order" className="font-semibold text-darkcoral underline">
                            party &amp; bulk orders
                        </Link>
                        .
                    </p>
                </header>

                {/* Application Card */}
                <section
                    aria-labelledby="chef-form-heading"
                    className="rounded-2xl border border-blushtint bg-white p-5 shadow-md sm:p-8"
                >
                    <div className="mb-6 border-b border-blushtint pb-4">
                        <h2 id="chef-form-heading" className="text-lg font-bold text-charcoal sm:text-xl">
                            Chef &amp; Kitchen Details
                        </h2>
                        <p className="mt-1 text-xs text-forestgreen sm:text-sm">
                            Fields marked with * are required.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label htmlFor="chef-name" className={labelClass}>
                                    Name *
                                </label>
                                <input
                                    id="chef-name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="chef-email" className={labelClass}>
                                    Email *
                                </label>
                                <input
                                    id="chef-email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="chef-phone" className={labelClass}>
                                    WhatsApp Number *
                                </label>
                                <input
                                    id="chef-phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    placeholder="+91 98XXX XXXXX"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="chef-location" className={labelClass}>
                                    Location in Chennai *
                                </label>
                                <input
                                    id="chef-location"
                                    name="location"
                                    type="text"
                                    required
                                    placeholder="e.g., Mylapore, Adyar, Alwarpet"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="chef-dailyorbulk" className={labelClass}>
                                Do you cook on a daily basis? *
                            </label>
                            <select
                                id="chef-dailyorbulk"
                                name="dailyorbulk"
                                required
                                value={formData.dailyorbulk}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="" disabled>
                                    Select your schedule
                                </option>
                                <option value="Yes, I can undertake orders on daily basis">
                                    Yes, I can undertake orders on daily basis
                                </option>
                                <option value="No, I undertake only bulk orders">
                                    No, I undertake only bulk orders
                                </option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="chef-menusICook" className={labelClass}>
                                List the menus you can cook *
                            </label>
                            <input
                                id="chef-menusICook"
                                name="menusICook"
                                type="text"
                                required
                                placeholder="e.g., Biriyani, South Indian veg meals, gravies, halwas"
                                value={formData.menusICook}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="chef-message" className={labelClass}>
                                Any specific note or requirement?
                            </label>
                            <textarea
                                id="chef-message"
                                name="message"
                                rows={4}
                                placeholder="Tell us about your kitchen capacity, timings, or specialties..."
                                value={formData.message}
                                onChange={handleChange}
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        {feedback && (
                            <div
                                role="status"
                                className={`rounded-xl border px-4 py-3 text-xs font-medium sm:text-sm ${feedback.type === 'success'
                                    ? 'border-sagegreen bg-sagegreen/20 text-charcoal'
                                    : 'border-darkcoral/40 bg-blushtint text-darkcoral'
                                    }`}
                            >
                                {feedback.text}
                            </div>
                        )}

                        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                            <Link
                                href="/"
                                className="inline-flex items-center justify-center rounded-full border border-forestgreen/25 bg-warmcream px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-blushtint"
                            >
                                Back to Home
                            </Link>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="cursor-pointer rounded-full bg-darkcoral px-7 py-2.5 text-sm font-semibold text-warmcream shadow-xs transition hover:bg-decorativecoral disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? 'Sending Application...' : 'Send Application'}
                            </button>
                        </div>
                    </form>
                </section>

                <div className="mt-12">
                    <Cta />
                </div>
            </main>

            <Footer />
        </div>
    );
}