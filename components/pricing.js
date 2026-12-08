'use client';

import React, { useEffect, useState } from 'react';

// Google Material Symbols (font). Icon names come from https://fonts.google.com/icons
function Icon({ name, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined inline-flex shrink-0 items-center justify-center select-none overflow-hidden leading-none ${className}`}
    >
      {name}
    </span>
  );
}

const NON_VEG_FEATURES = [
  { icon: 'restaurant', text: 'Freshly cooked non-veg main, side & accompaniments' },
  { icon: 'tune', text: 'Customizable spice & portion preferences' },
  { icon: 'delivery_dining', text: 'Free delivery within 5 km; Porter rates beyond' },
];

const VEG_FEATURES = [
  { icon: 'eco', text: 'Wholesome, zero-preservative home-style veg meal' },
  { icon: 'favorite', text: 'Light, balanced everyday comfort food' },
  { icon: 'delivery_dining', text: 'Free delivery within 5 km; Porter rates beyond' },
];

const CORPORATE_FEATURES = [
  { icon: 'payments', text: '₹150 per meal for office & team orders' },
  { icon: 'groups', text: 'Minimum 20 meals per daily order (flexible split)' },
  { icon: 'schedule', text: 'Punctual batch delivery for working teams' },
  { icon: 'delivery_dining', text: 'Custom delivery coordination across Chennai' },
];

const plans = [
  {
    id: 'non-veg-meal-plan',
    badgeIcon: 'restaurant_menu',
    name: 'Homemade Non-Veg Meal Subscription',
    audience: 'For non-veg lovers, bachelors & working couples',
    price: '₹ 220 /-',
    unit: 'starting / day',
    note: 'Daily, weekly & monthly options • Menu varies daily',
    features: NON_VEG_FEATURES,
    cta: 'Subscribe Now',
    defaultDuration: 'Monthly',
    defaultMeals: '1',
    highlight: true,
  },
  {
    id: 'veg-tiffin-plan',
    badgeIcon: 'eco',
    name: 'Daily Homemade Veg Tiffin Plan',
    audience: 'For families, seniors & everyday veg eaters',
    price: '₹ 180 /-',
    unit: 'starting / day',
    note: 'Freshly prepared daily • No preservatives',
    features: VEG_FEATURES,
    cta: 'Subscribe Now',
    defaultDuration: 'Monthly',
    defaultMeals: '1',
  },
  {
    id: 'corporate-meal-plan',
    badgeIcon: 'business_center',
    name: 'Corporate Office Meal Plan',
    audience: 'For offices, clinics, teams & HR admins',
    price: '₹ 150 /-',
    unit: '/ meal',
    note: 'Minimum 20 meals per order',
    features: CORPORATE_FEATURES,
    cta: 'Enquire Now',
    defaultDuration: 'Corporate Batch',
    defaultMeals: '20',
  },
];

const INITIAL_FORM = {
  planType: 'Homemade Non-Veg Meal Subscription',
  duration: 'Monthly',
  startDate: '',
  mealCount: '1',
  name: '',
  email: '',
  phone: '',
  location: '',
  notes: '',
};

const inputStyles =
  'w-full rounded-xl border border-forestgreen/25 bg-warmcream px-3.5 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 transition focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30';

const labelStyles =
  'mb-1 block text-xs font-bold uppercase tracking-wide text-charcoal';

function getTomorrowIso() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const y = tomorrow.getFullYear();
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const d = String(tomorrow.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function PricingCard() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const openPlanPopup = (plan) => {
    setSelectedPlan(plan);
    setStatus(null);
    setFormData({
      ...INITIAL_FORM,
      planType: plan.name,
      duration: plan.defaultDuration,
      startDate: getTomorrowIso(),
      mealCount: plan.defaultMeals,
    });
  };

  const closePopup = () => {
    setSelectedPlan(null);
    setStatus(null);
  };

  useEffect(() => {
    if (!selectedPlan) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closePopup();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlan]);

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
        duration: nextIsCorp ? 'Corporate Batch' : prev.duration,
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
    setStatus(null);

    const parsedMeals = Number(formData.mealCount) || 1;
    if (isCorporate && parsedMeals < 20) {
      setSubmitting(false);
      setStatus({
        type: 'error',
        text: 'Corporate Office Meal Plan requires a minimum of 20 meals per daily order.',
      });
      return;
    }

    try {
      const endpoint = isCorporate
        ? '/api/gsheet_bulk'
        : '/api/meal-subscription';

      const payload = isCorporate
        ? {
          ...formData,
          mealCount: parsedMeals,
          noOfGuest: parsedMeals,
          dateOfEvent: formData.startDate,
          locationOfEvent: formData.location,
          companyName: formData.name,
          planPrice: selectedPlan?.price || '₹ 150 /-',
          Timestamp: new Date().toISOString(),
        }
        : {
          ...formData,
          mealCount: parsedMeals,
          planPrice: selectedPlan?.price || '',
          Timestamp: new Date().toISOString(),
        };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json()
        : { message: `Server returned status ${response.status} (non-JSON response).` };

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit subscription request');
      }

      setStatus({
        type: 'success',
        text: `Request submitted! Reference #${data.refNo || 'NEW'} has been saved to ${isCorporate ? 'bulkorder' : 'subscription'
          }, Telegram, and your email.`,
      });
      setFormData({
        ...INITIAL_FORM,
        planType: formData.planType,
        duration: formData.duration,
        startDate: getTomorrowIso(),
        mealCount: isCorporate ? '20' : '1',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Could not send your request. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="meal-plans-heading"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 xl:px-0"
    >
      <div className="mb-8 text-center">
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-darkcoral">
          Fresh Homemade Food in Chennai
        </p>
        <h2
          id="meal-plans-heading"
          className="text-2xl font-bold tracking-wide text-charcoal sm:text-3xl"
        >
          Meal Subscription &amp; Corporate Plans
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => {
          const {
            id,
            badgeIcon,
            name,
            audience,
            price,
            unit,
            note,
            features,
            cta,
            highlight,
          } = plan;

          return (
            <article
              key={id}
              aria-labelledby={id}
              className={`flex flex-col rounded-xl border p-5 shadow-md transition-colors sm:p-6 ${highlight
                ? 'border-sagegreen/60 bg-blushtint text-charcoal'
                : 'border-blushtint bg-warmcream text-charcoal'
                }`}
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16 ${highlight
                  ? 'bg-sagegreen text-charcoal'
                  : 'bg-blushtint text-darkcoral'
                  }`}
              >
                <Icon name={badgeIcon} className="h-8 w-8 text-[28px]" />
              </div>

              <h3 id={id} className="mb-1 text-xl font-bold text-charcoal sm:text-2xl">
                {name}
              </h3>
              <p className="mb-4 text-sm text-forestgreen sm:text-base">{audience}</p>

              <p className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-2xl font-extrabold text-darkcoral sm:text-3xl">
                  {price}
                </span>
                <span className="text-sm font-bold text-charcoal sm:text-base">{unit}</span>
              </p>
              <p className="mb-5 min-h-5 text-xs text-forestgreen sm:text-sm">{note}</p>

              <ul className="mb-6 space-y-2.5 text-sm text-charcoal sm:text-base">
                {features.map(({ icon, text }) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <Icon
                      name={icon}
                      className={`mt-0.5 h-6 w-6 text-[22px] ${highlight ? 'text-darkcoral' : 'text-sagegreen'
                        }`}
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => openPlanPopup(plan)}
                className="mt-auto inline-block cursor-pointer self-center rounded-full bg-darkcoral px-6 py-2.5 text-center font-semibold text-warmcream transition hover:bg-decorativecoral"
              >
                {cta}
              </button>
            </article>
          );
        })}
      </div>

      {/* Pop-Up Subscription Form Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pricing-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-3 backdrop-blur-xs sm:p-5"
          onClick={closePopup}
        >
          <div
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-blushtint bg-white p-5 text-charcoal shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-blushtint pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                  {selectedPlan.price} {selectedPlan.unit}
                </p>
                <h3
                  id="pricing-popup-title"
                  className="mt-1 text-xl font-bold text-charcoal sm:text-2xl"
                >
                  {selectedPlan.name}
                </h3>
                <p className="mt-0.5 text-xs text-forestgreen">
                  {selectedPlan.audience}
                </p>
              </div>

              <button
                type="button"
                onClick={closePopup}
                aria-label="Close form popup"
                className="cursor-pointer rounded-full border border-blushtint bg-warmcream px-3 py-1.5 text-xs font-bold text-charcoal transition hover:bg-blushtint"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="popup-planType" className={labelStyles}>
                    Selected Plan *
                  </label>
                  <select
                    id="popup-planType"
                    name="planType"
                    required
                    value={formData.planType}
                    onChange={handleChange}
                    className={inputStyles}
                  >
                    {plans.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="popup-duration" className={labelStyles}>
                    Duration / Billing *
                  </label>
                  <select
                    id="popup-duration"
                    name="duration"
                    required
                    value={formData.duration}
                    onChange={handleChange}
                    className={inputStyles}
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Corporate Batch">Corporate Batch</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="popup-mealCount" className={labelStyles}>
                    {isCorporate ? 'Meals Per Day (Min. 20) *' : 'Meals / Boxes *'}
                  </label>
                  <input
                    id="popup-mealCount"
                    name="mealCount"
                    type="number"
                    min={isCorporate ? 20 : 1}
                    required
                    value={formData.mealCount}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="popup-startDate" className={labelStyles}>
                    Start Date (From Tomorrow) *
                  </label>
                  <input
                    id="popup-startDate"
                    name="startDate"
                    type="date"
                    min={getTomorrowIso()}
                    required
                    value={formData.startDate}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="popup-name" className={labelStyles}>
                    Name / Company *
                  </label>
                  <input
                    id="popup-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name or Company Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="popup-phone" className={labelStyles}>
                    WhatsApp Number *
                  </label>
                  <input
                    id="popup-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="popup-email" className={labelStyles}>
                    Email Address *
                  </label>
                  <input
                    id="popup-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="popup-location" className={labelStyles}>
                    Area / IT Park in Chennai *
                  </label>
                  <input
                    id="popup-location"
                    name="location"
                    type="text"
                    required
                    placeholder="e.g., Mylapore, TIDEL Park Taramani"
                    value={formData.location}
                    onChange={handleChange}
                    className={inputStyles}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="popup-notes" className={labelStyles}>
                  Preferences / Veg-Non-Veg Split / Notes
                </label>
                <textarea
                  id="popup-notes"
                  name="notes"
                  rows={3}
                  placeholder="Spice preference, lunch/dinner timing, or corporate split..."
                  value={formData.notes}
                  onChange={handleChange}
                  className={`${inputStyles} resize-y`}
                />
              </div>

              {status && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs font-medium sm:text-sm ${status.type === 'success'
                    ? 'border-sagegreen bg-sagegreen/20 text-charcoal'
                    : 'border-darkcoral/40 bg-blushtint text-darkcoral'
                    }`}
                >
                  {status.text}
                </div>
              )}

              <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closePopup}
                  className="cursor-pointer rounded-full border border-forestgreen/25 bg-warmcream px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-blushtint"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-full bg-darkcoral px-6 py-2.5 text-sm font-semibold text-warmcream shadow-xs transition hover:bg-decorativecoral disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default PricingCard;