'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import moment from 'moment-timezone';

const TZ = 'Asia/Kolkata';

// Ordering windows (HH:mm, IST)
const isLunchOpen = (time, lunch) =>
    lunch !== '' && (time >= '18:00' || time <= '10:00');

const isDinnerOpen = (time, dinner) =>
    dinner !== '' && time >= '13:00' && time <= '19:00';

function MenuCard({ id, label, date, items, price, isOpen, ready, href, closedText }) {
    const active = ready && isOpen;

    return (
        <article
            aria-labelledby={id}
            className="w-full rounded-lg bg-sagegreen p-4 shadow-md sm:p-6"
        >
            <p className="mb-3 text-right text-sm text-gray-400 sm:text-base">
                Date: {date}
            </p>

            <h3
                id={id}
                className="mb-2 text-lg font-bold uppercase tracking-wider text-primary sm:text-xl lg:text-2xl"
            >
                {label}
            </h3>

            {/* Status only renders after mount so server and client HTML match */}
            <p className="min-h-5 text-sm" aria-live="polite">
                {ready &&
                    (isOpen ? (
                        <span className="text-green-500">Current Status: Order Undertaken</span>
                    ) : (
                        <span className="text-red-500">Current Status: {closedText}</span>
                    ))}
            </p>

            <p className="mt-2 text-base font-bold uppercase tracking-wider text-white sm:text-lg">
                {items}
            </p>

            <div className="my-6 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-2xl font-extrabold text-accent sm:text-3xl">
                    ₹ {price} /-
                </span>
                <span className="text-base font-bold text-accent sm:text-lg">/ per BOX</span>
            </div>

            {active ? (
                <Link
                    href={href}
                    className="inline-block rounded-full bg-complementary px-4 py-2 font-semibold text-white"
                >
                    Order Now
                </Link>
            ) : (
                <span
                    role="link"
                    aria-disabled="true"
                    className="inline-block cursor-not-allowed rounded-full bg-gray-300 px-4 py-2 font-semibold text-white opacity-60"
                >
                    Order Now
                </span>
            )}
        </article>
    );
}

const TodaysMenu = ({ date, lunch, lunchPrice, dinner, dinnerPrice }) => {
    const [time, setTime] = useState(null);

    useEffect(() => {
        const tick = () => setTime(moment().tz(TZ).format('HH:mm'));
        tick();
        const interval = setInterval(tick, 30000);
        return () => clearInterval(interval);
    }, []);

    const ready = time !== null;

    return (
        <section
            aria-labelledby="todays-menu-heading"
            className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 xl:px-0"
        >
            <h2
                id="todays-menu-heading"
                className="mb-6 text-center text-2xl font-bold tracking-wide sm:text-3xl"
            >
                Today&apos;s Menu
            </h2>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <MenuCard
                    id="todays-lunch-heading"
                    label="Today's Lunch Menu"
                    date={date}
                    items={lunch}
                    price={lunchPrice}
                    isOpen={ready && isLunchOpen(time, lunch)}
                    ready={ready}
                    href="/todays-lunch-order"
                    closedText="Order closed"
                />
                <MenuCard
                    id="todays-dinner-heading"
                    label="Today's Dinner Menu"
                    date={date}
                    items={dinner}
                    price={dinnerPrice}
                    isOpen={ready && isDinnerOpen(time, dinner)}
                    ready={ready}
                    href="/todays-dinner-order"
                    closedText="Order not Undertaken"
                />
            </div>
        </section>
    );
};

export default TodaysMenu;