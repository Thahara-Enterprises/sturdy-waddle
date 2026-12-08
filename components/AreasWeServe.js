'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

const CHENNAI_SERVICE_AREAS = [
    'Mylapore',
    'Triplicane',
    'Royapettah',
    'R A Puram',
    'Thousand Lights',
    'Pattinambakkam',
    'Mirsahibpet',
    'Nandanam',
    'Adyar',
    'Santhome',
    'Balaji Nagar',
    'Dr. MGR Janaki College',
    'Alwarpet',
    'Valleeswaran Thottam',
    'Chepauk',
    'Gopalapuram',
    'Anna Salai',
    'City Center',
    'Kailasapuram Mylapore',
    'Abhiramapuram',
    'Teynampet',
    'Ice House',
    'Krishnampet',
    'T Nagar',
    'Velachery',
    'Sholinganalur',
    'Nungambakkam',
    'Villivakkam',
    'Ayanavaram',
    'Anna Nagar',
];

export default function AreasWeServeSection() {
    const [areaQuery, setAreaQuery] = useState('');

    const filteredAreas = useMemo(() => {
        const q = areaQuery.trim().toLowerCase();
        if (!q) return CHENNAI_SERVICE_AREAS;
        return CHENNAI_SERVICE_AREAS.filter((area) =>
            area.toLowerCase().includes(q)
        );
    }, [areaQuery]);

    return (
        <section
            aria-labelledby="areas-heading"
            className="bg-warmcream py-12 sm:py-16"
        >
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                            Chennai Delivery Coverage • Mylapore Kitchen
                        </p>
                        <h2
                            id="areas-heading"
                            className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl"
                        >
                            Areas We Serve
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forestgreen sm:text-base">
                            Freshly prepared homemade meals delivered across central, south, and
                            west Chennai. Free delivery within{' '}
                            <strong className="font-bold text-charcoal">5 km</strong> (and per
                            2 parcels) around Mylapore; Porter app rates apply beyond.
                        </p>
                    </div>

                    <div className="w-full sm:w-72">
                        <label htmlFor="chennai-area-filter" className="sr-only">
                            Filter Chennai delivery areas
                        </label>
                        <input
                            id="chennai-area-filter"
                            type="search"
                            value={areaQuery}
                            onChange={(e) => setAreaQuery(e.target.value)}
                            placeholder="Search area (e.g., Adyar, T Nagar)..."
                            className="w-full rounded-full border border-forestgreen/25 bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 shadow-2xs transition focus:border-darkcoral focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                        />
                    </div>
                </div>

                {/* Two-Column Content: Locality Chips + Map Card */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Left: Localities & Delivery Highlights */}
                    <div className="flex flex-col justify-between rounded-2xl border border-blushtint bg-white p-5 shadow-md sm:p-7 lg:col-span-6">
                        <div>
                            <div className="mb-4 flex items-center justify-between gap-2 border-b border-blushtint pb-3">
                                <h3 className="text-base font-bold text-charcoal sm:text-lg">
                                    Covered Localities in Chennai
                                </h3>
                                <span className="rounded-full bg-sagegreen/25 px-3 py-0.5 text-xs font-bold text-charcoal">
                                    {filteredAreas.length}{' '}
                                    {filteredAreas.length === 1 ? 'Area' : 'Areas'}
                                </span>
                            </div>

                            {filteredAreas.length > 0 ? (
                                <ul className="flex flex-wrap gap-2">
                                    {filteredAreas.map((area) => (
                                        <li
                                            key={area}
                                            className="rounded-full border border-blushtint bg-warmcream px-3.5 py-1.5 text-xs font-semibold text-charcoal transition hover:border-darkcoral/40 hover:bg-blushtint/60 sm:text-sm"
                                        >
                                            {area}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="rounded-xl border border-blushtint bg-blushtint/45 p-4 text-sm text-charcoal">
                                    No matching locality in the quick list for{' '}
                                    <strong className="font-bold">&ldquo;{areaQuery}&rdquo;</strong>.
                                    We still coordinate deliveries across Chennai via Porter—reach out
                                    on{' '}
                                    <Link
                                        href="/meal-subscription"
                                        className="font-bold text-darkcoral underline"
                                    >
                                        Meal Subscription
                                    </Link>{' '}
                                    to confirm.
                                </div>
                            )}
                        </div>

                        {/* Delivery Policy Strip + Quick Actions */}
                        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-blushtint pt-5 sm:flex-row sm:items-center">
                            <div className="space-y-1 text-xs text-forestgreen sm:text-sm">
                                <p>
                                    <strong className="text-charcoal">Free Zone:</strong> Within 5 km
                                    of Mylapore (per 2 parcels)
                                </p>
                                <p>
                                    <strong className="text-charcoal">Cutoffs:</strong> 10:00 AM
                                    (Lunch) • 6:00 PM (Dinner)
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-wrap gap-2.5">
                                <Link
                                    href="/todays-menu-update"
                                    className="inline-flex items-center justify-center rounded-full border border-darkcoral/30 bg-warmcream px-4 py-2 text-xs font-bold text-charcoal transition hover:bg-blushtint sm:text-sm"
                                >
                                    Today&apos;s Hot Meal
                                </Link>
                                <Link
                                    href="/meal-subscription"
                                    className="inline-flex items-center justify-center rounded-full bg-darkcoral px-5 py-2 text-xs font-bold text-warmcream shadow-xs transition hover:bg-decorativecoral sm:text-sm"
                                >
                                    Meal Subscription
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right: Embedded Google My Maps Card */}
                    <div className="overflow-hidden rounded-2xl border border-blushtint bg-white p-3 shadow-md sm:p-4 lg:col-span-6">
                        <div className="mb-3 flex items-center justify-between px-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-charcoal">
                                Interactive Delivery Map
                            </span>
                            <span className="rounded-full bg-blushtint px-3 py-0.5 text-[11px] font-bold text-darkcoral">
                                Mylapore • Chennai
                            </span>
                        </div>

                        <iframe
                            className="h-80 w-full rounded-xl border-0 sm:h-96"
                            title="Assafa Delicacy Home food delivery Areas in Chennai"
                            loading="lazy"
                            src="https://www.google.com/maps/d/embed?mid=1gBGVRr6YtG2monnRbwlH4FTUG355Ypk&ehbc=2E312F"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}