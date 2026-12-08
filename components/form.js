'use client';

import React, { useState } from 'react';
import Container from './container';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  location: '',
  dailyorbulk: '',
  menusICook: '',
  message: '',
};

const inputStyles =
  'w-full rounded-xl border border-forestgreen/25 bg-warmcream px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 transition focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30 sm:text-base';

const labelStyles = 'mb-1.5 block text-sm font-semibold text-charcoal';

const Form = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/gsheet_becomeachef', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to submit application');
      }

      setStatusMessage({
        type: 'success',
        text: 'Application received! Our Assafa Delicacy kitchen team will reach out shortly.',
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Something went wrong while sending your details. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="mt-4 flex w-full max-w-2xl flex-col">
      <form
        onSubmit={handleSubmit}
        className="mb-4 rounded-2xl border border-blushtint bg-white p-6 shadow-md sm:p-8"
      >
        <div className="mb-6 border-b border-blushtint pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-darkcoral">
            Kitchen Partner Application
          </p>
          <h3 className="mt-1 text-xl font-bold text-charcoal sm:text-2xl">
            Join Our Home-Chef Network
          </h3>
          <p className="mt-1 text-sm text-forestgreen">
            Share your specialty dishes and availability in Chennai.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelStyles}>
              Name <span className="text-darkcoral">*</span>
            </label>
            <input
              type="text"
              required
              id="name"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyles}>
              Email <span className="text-darkcoral">*</span>
            </label>
            <input
              type="email"
              required
              id="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="phone" className={labelStyles}>
              WhatsApp Number <span className="text-darkcoral">*</span>
            </label>
            <input
              type="tel"
              required
              id="phone"
              name="phone"
              placeholder="+91 98XXX XXXXX"
              value={formData.phone}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="location" className={labelStyles}>
              Location in Chennai <span className="text-darkcoral">*</span>
            </label>
            <input
              type="text"
              required
              id="location"
              name="location"
              placeholder="e.g., Mylapore, Adyar, Alwarpet"
              value={formData.location}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="dailyorbulk" className={labelStyles}>
              Do you cook on a daily basis? <span className="text-darkcoral">*</span>
            </label>
            <select
              required
              id="dailyorbulk"
              name="dailyorbulk"
              value={formData.dailyorbulk}
              onChange={handleChange}
              className={inputStyles}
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

          <div className="sm:col-span-2">
            <label htmlFor="menusICook" className={labelStyles}>
              List the menus you can cook <span className="text-darkcoral">*</span>
            </label>
            <input
              type="text"
              required
              id="menusICook"
              name="menusICook"
              placeholder="e.g., Biriyani, South Indian veg meals, gravies, halwas"
              value={formData.menusICook}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelStyles}>
              Any specific note or requirement?
            </label>
            <textarea
              rows={4}
              id="message"
              name="message"
              placeholder="Tell us about your kitchen capacity, timings, or specialties..."
              value={formData.message}
              onChange={handleChange}
              className={`${inputStyles} resize-y`}
            />
          </div>
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${statusMessage.type === 'success'
                ? 'border-sagegreen bg-sagegreen/20 text-charcoal'
                : 'border-darkcoral/40 bg-blushtint text-darkcoral'
              }`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full cursor-pointer rounded-full bg-darkcoral px-7 py-3 text-sm font-semibold text-warmcream shadow-sm transition hover:bg-decorativecoral disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-base"
          >
            {isSubmitting ? 'Sending...' : 'Send Application'}
          </button>
        </div>
      </form>
    </Container>
  );
};

export default Form;