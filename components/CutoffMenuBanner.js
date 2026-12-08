'use client';

import React from 'react';
import Link from 'next/link';

export default function CutoffMenuBanner() {
    return (
        <section
            aria-labelledby="hot-meal-cutoff-heading"
            className="mx-auto my-8 w-full max-w-7xl px-3 sm:px-6 lg:px-8"
        >
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-blushtint bg-white p-5 shadow-md sm:p-7 lg:flex-row lg:items-center">
                {/* Left: Cutoff Rules & Availability */}
                <div className="max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                        Fresh Homemade Kitchen • Chennai Order Cutoffs
                    </p>
                    <h2
                        id="hot-meal-cutoff-heading"
                        className="mt-1 text-xl font-bold tracking-tight text-charcoal sm:text-2xl lg:text-3xl"
                    >
                        Today&apos;s Hot Meal &amp; Meal Subscriptions
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-forestgreen sm:text-base">
                        Today&apos;s Hot Meal is available on both{' '}
                        <strong className="font-bold text-charcoal">Meal Subscription</strong> and{' '}
                        <strong className="font-bold text-charcoal">Today&apos;s Hot Meal</strong>,
                        with same-day orders closing at{' '}
                        <strong className="font-bold text-charcoal">10:00 AM</strong> for lunch and{' '}
                        <strong className="font-bold text-charcoal">6:00 PM</strong> for dinner.
                        Upcoming subscription days open starting from tomorrow.
                    </p>

                    {/* Compact Cutoff Badges */}
                    <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-bold">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blushtint px-3.5 py-1.5 text-charcoal">
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-darkcoral"
                            />
                            Lunch Cutoff: 10:00 AM
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blushtint px-3.5 py-1.5 text-charcoal">
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-darkcoral"
                            />
                            Dinner Cutoff: 6:00 PM
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sagegreen/25 px-3.5 py-1.5 text-charcoal">
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-sagegreen"
                            />
                            Hot Meal &amp; Plans on Meal Subscription
                        </span>
                    </div>
                </div>

                {/* Right: Action Links */}
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                    <Link
                        href="/todays-menu-update"
                        className="inline-flex items-center justify-center rounded-full border border-darkcoral/30 bg-warmcream px-5 py-3 text-center text-sm font-bold text-charcoal transition hover:bg-blushtint"
                    >
                        Today&apos;s Hot Meal
                    </Link>
                    <Link
                        href="/meal-subscription"
                        className="inline-flex items-center justify-center rounded-full bg-darkcoral px-6 py-3 text-center text-sm font-bold text-warmcream shadow-xs transition hover:bg-decorativecoral"
                    >
                        Meal Subscription
                    </Link>
                </div>
            </div>
        </section>
    );
}