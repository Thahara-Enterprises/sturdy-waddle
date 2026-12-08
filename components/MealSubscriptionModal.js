'use client';

import React, { useEffect, useState } from 'react';

const INITIAL_STATE = {
    planType: 'Homemade Non-Veg Meal Subscription',
    duration: 'Daily',
    mealSlot: 'Lunch & Dinner (Both)',
    startDate: '',
    mealCount: '1',
    name: '',
    companyName: '',
    email: '',
    phone: '',
    location: '',
};

const MEAL_SLOTS = ['Lunch Only', 'Dinner Only', 'Lunch & Dinner (Both)'];

const inputClass =
    'w-full rounded-xl border border-forestgreen/25 bg-warmcream px-3.5 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 transition focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30';

const labelClass =
    'mb-1 block text-xs font-bold uppercase tracking-wide text-charcoal';

export default function MealSubscriptionModal({
    isOpen,
    onClose,
    defaultPlan = 'Homemade Non-Veg Meal Subscription',
    defaultStartDate = '',
    selectedMealSummary = '',
}) {
    const [formData, setFormData] = useState({
        ...INITIAL_STATE,
        planType: defaultPlan,
        startDate: defaultStartDate,
    });
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        const isCorp = (defaultPlan || '').toLowerCase().includes('corporate');
        setFormData((prev) => ({
            ...prev,
            planType: defaultPlan || prev.planType,
            startDate: defaultStartDate || prev.startDate,
            duration: isCorp ? 'Corporate Batch' : 'Daily',
            mealCount: isCorp ? '20' : '1',
        }));
        setFeedback(null);
    }, [defaultPlan, defaultStartDate, isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const isCorporate = (formData.planType || '')
        .toLowerCase()
        .includes('corporate');

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'planType') {
            const nextIsCorp = value.toLowerCase().includes('corporate');
            setFormData((prev) => ({
                ...prev,
                planType: value,
                duration: nextIsCorp ? 'Corporate Batch' : 'Daily',
                mealCount: nextIsCorp
                    ? Math.max(20, Number(prev.mealCount) || 20).toString()
                    : '1',
            }));
            return;
        }

        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFeedback(null);

        const parsedCount = Number(formData.mealCount) || 1;
        if (isCorporate && parsedCount < 20) {
            setSubmitting(false);
            setFeedback({
                type: 'error',
                text: 'Corporate Veg Meal Plan requires a minimum of 20 vegetarian meals per daily order.',
            });
            return;
        }

        try {
            const endpoint = isCorporate
                ? '/api/corporate-meal'
                : '/api/meal-subscription';

            const requestPayload = isCorporate
                ? {
                    ...formData,
                    mealCount: parsedCount,
                    noOfGuest: parsedCount,
                    dateOfEvent: formData.startDate,
                    locationOfEvent: formData.location,
                    corporateDietary: 'Vegetarian Only (₹150/meal)',
                    selectedMealSummary,
                    Timestamp: new Date().toISOString(),
                }
                : {
                    ...formData,
                    mealCount: parsedCount,
                    corporateDietary: 'Standard',
                    selectedMealSummary,
                    Timestamp: new Date().toISOString(),
                };

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestPayload),
            });

            const contentType = res.headers.get('content-type') || '';
            const data = contentType.includes('application/json')
                ? await res.json()
                : { message: `Server returned status ${res.status} (non-JSON response).` };

            if (!res.ok) {
                throw new Error(data.message || 'Unable to submit request');
            }

            setFeedback({
                type: 'success',
                text: isCorporate
                    ? `Corporate enquiry confirmed! Reference #${data.refNo || 'BULK'} has been saved to our bulk order sheet.`
                    : `Request confirmed! Reference #${data.refNo || 'NEW'} has been sent to our kitchen, Telegram, and your email.`,
            });
            setFormData({
                ...INITIAL_STATE,
                planType: formData.planType,
                duration: formData.duration,
                mealSlot: formData.mealSlot,
                startDate: defaultStartDate,
                mealCount: isCorporate ? '20' : '1',
            });
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err.message || 'Could not submit right now. Please try again.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscription-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-3 backdrop-blur-xs sm:p-5"
            onClick={onClose}
        >
            <div
                className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-blushtint bg-white p-5 text-charcoal shadow-xl sm:p-7"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-5 flex items-start justify-between gap-4 border-b border-blushtint pb-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                            {isCorporate
                                ? 'Corporate Veg Meal Plan • ₹150 / Meal (Min. 20 Veg Meals)'
                                : 'Assafa Delicacy • Chennai'}
                        </p>
                        <h2
                            id="subscription-modal-title"
                            className="mt-1 text-xl font-bold text-charcoal sm:text-2xl"
                        >
                            {isCorporate ? 'Corporate Veg Meal Enquiry' : 'Meal Subscription Request'}
                        </h2>
                        {selectedMealSummary && (
                            <p className="mt-1 text-xs text-forestgreen">
                                Context:{' '}
                                <strong className="text-charcoal">{selectedMealSummary}</strong>
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="cursor-pointer rounded-full border border-blushtint bg-warmcream px-3 py-1.5 text-xs font-bold text-charcoal transition hover:bg-blushtint"
                    >
                        ✕ Close
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="sub-planType" className={labelClass}>
                                Plan Type *
                            </label>
                            <select
                                id="sub-planType"
                                name="planType"
                                required
                                value={formData.planType}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="Homemade Non-Veg Meal Subscription">
                                    Homemade Non-Veg Meal Subscription (₹220+/day)
                                </option>
                                <option value="Daily Homemade Veg Tiffin Plan">
                                    Daily Homemade Veg Tiffin Plan (₹180+/day • ₹150 options)
                                </option>
                                <option value="Corporate Veg Meal Plan">
                                    Corporate Veg Meal Plan (Veg Only • ₹150/meal • Min. 20)
                                </option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="sub-duration" className={labelClass}>
                                Subscription / Billing *
                            </label>
                            <select
                                id="sub-duration"
                                name="duration"
                                required
                                value={formData.duration}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="Daily">Daily</option>
                                <option value="Weekly">Weekly</option>
                                <option value="Monthly">Monthly</option>
                                <option value="Corporate Batch">Corporate Batch</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <span className={labelClass}>Meal Timing *</span>
                            <div
                                role="radiogroup"
                                aria-label="Select Lunch, Dinner, or Both"
                                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                            >
                                {MEAL_SLOTS.map((slot) => {
                                    const active = formData.mealSlot === slot;
                                    return (
                                        <button
                                            key={slot}
                                            type="button"
                                            role="radio"
                                            aria-checked={active}
                                            onClick={() =>
                                                setFormData((prev) => ({ ...prev, mealSlot: slot }))
                                            }
                                            className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition sm:text-sm ${active
                                                ? 'border-darkcoral bg-darkcoral text-warmcream shadow-2xs'
                                                : 'border-forestgreen/25 bg-warmcream text-charcoal hover:border-darkcoral/40 hover:bg-blushtint/50'
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {isCorporate && (
                            <>
                                <div className="sm:col-span-2">
                                    <label htmlFor="sub-companyName" className={labelClass}>
                                        Company / Office / Clinic Name *
                                    </label>
                                    <input
                                        id="sub-companyName"
                                        name="companyName"
                                        type="text"
                                        required={isCorporate}
                                        placeholder="e.g., Acme Solutions, TIDEL Park Taramani"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="sm:col-span-2 rounded-xl border border-sagegreen/50 bg-sagegreen/15 px-3.5 py-2.5 text-xs font-semibold text-charcoal">
                                    Corporate meals are served <strong>Vegetarian Only</strong> at{' '}
                                    <strong>₹150 per meal</strong> (minimum <strong>20 meals</strong> per
                                    daily order).
                                </div>
                            </>
                        )}

                        <div>
                            <label htmlFor="sub-mealCount" className={labelClass}>
                                {isCorporate ? 'Veg Meals / Day (Min. 20) *' : 'Meals / Boxes *'}
                            </label>
                            <input
                                id="sub-mealCount"
                                name="mealCount"
                                type="number"
                                min={isCorporate ? 20 : 1}
                                required
                                value={formData.mealCount}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="sub-startDate" className={labelClass}>
                                Start Date *
                            </label>
                            <input
                                id="sub-startDate"
                                name="startDate"
                                type="date"
                                required
                                value={formData.startDate}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="sub-name" className={labelClass}>
                                {isCorporate ? 'Contact Person Name *' : 'Full Name *'}
                            </label>
                            <input
                                id="sub-name"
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
                            <label htmlFor="sub-phone" className={labelClass}>
                                WhatsApp Number *
                            </label>
                            <input
                                id="sub-phone"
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
                            <label htmlFor="sub-email" className={labelClass}>
                                Email Address *
                            </label>
                            <input
                                id="sub-email"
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
                            <label htmlFor="sub-location" className={labelClass}>
                                Delivery Area / IT Park in Chennai *
                            </label>
                            <input
                                id="sub-location"
                                name="location"
                                type="text"
                                required
                                placeholder="e.g., Mylapore, TIDEL Park Taramani, Guindy"
                                value={formData.location}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>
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

                    <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full border border-forestgreen/25 bg-warmcream px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-blushtint"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="cursor-pointer rounded-full bg-darkcoral px-6 py-2.5 text-sm font-semibold text-warmcream shadow-xs transition hover:bg-decorativecoral disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting
                                ? 'Submitting...'
                                : isCorporate
                                    ? 'Send Corporate Veg Enquiry'
                                    : 'Confirm Subscription Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}