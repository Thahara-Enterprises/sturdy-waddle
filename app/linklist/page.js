'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const WHATSAPP_NUMBER = '919600052742';
const WHATSAPP_PREFILL = encodeURIComponent(
    'Hi Assafa Delicacy! I scanned your lunch promotion QR code and would like to know about individual & group meal drops.'
);

const LINK_ITEMS = [
    {
        id: 'brochure',
        label: 'Brochure & Lunch Menu PDF',
        badge: 'PDF Download',
        summary: 'Download our latest lunch promotion & homemade meal plan brochure.',
        detail: 'File: /public/brochure.pdf (Individual & Group Drop Meal Guide)',
        href: '/brochure.pdf',
        download: 'Assafa-Delicacy-Brochure.pdf',
        external: false,
        ctaText: 'Download brochure.pdf',
    },
    {
        id: 'whatsapp-chat',
        label: 'WhatsApp Direct Chat',
        badge: 'Instant Reply',
        summary: 'Chat directly with our Mylapore kitchen for individual or group orders.',
        detail: 'Phone / WhatsApp: +91 96000 52742 (Cutoffs: 10 AM Lunch • 6 PM Dinner)',
        href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_PREFILL}`,
        external: true,
        ctaText: 'Open WhatsApp Chat',
    },
    {
        id: 'whatsapp-channel',
        label: 'WhatsApp Channel',
        badge: 'Daily Updates',
        summary: 'Join our WhatsApp channel for daily rotating lunch & dinner menus.',
        detail: 'Replace the placeholder URL below once your WhatsApp Channel link is created.',
        href: 'https://chat.whatsapp.com/Ba9zkyjqzZA2Z4Wwdynvf9',
        external: true,
        ctaText: 'Join WhatsApp Channel',
    },
    {
        id: 'instagram',
        label: 'Instagram',
        badge: '@assafadelicacy',
        summary: 'See daily hot meals, biriyanis, mandis, and fresh kitchen batches.',
        detail: 'Follow Assafa Delicacy for daily reels and menu highlights.',
        href: 'https://www.instagram.com/assafa_cloud_kitchen_homefood/',
        external: true,
        ctaText: 'Visit Instagram',
    },
    {
        id: 'facebook',
        label: 'Facebook',
        badge: 'Community',
        summary: 'Updates on group orders, party catering, and Chennai meal plans.',
        detail: 'Connect with Assafa Delicacy on Facebook.',
        href: 'https://www.facebook.com/assafadelicacy.mylapore/',
        external: true,
        ctaText: 'Visit Facebook',
    },
    {
        id: 'email',
        label: 'Email Support & Group Enquiries',
        badge: 'Direct Mail',
        summary: 'Send group drop requirements, office meal lists, or feedback via email.',
        detail: 'To: assafadelicacy@gmail.com',
        href: 'mailto:assafadelicacy@gmail.com?subject=Lunch%20Promotion%20%26%20Group%20Drop%20Enquiry',
        external: false,
        ctaText: 'Send Email',
    },
    {
        id: 'website-home',
        label: 'Website Home Page',
        badge: 'Full Site',
        summary: 'Explore Today’s Hot Meal, Meal Subscriptions, Halwa Corner & Party Orders.',
        detail: 'Mylapore, Chennai Cloud Kitchen • Free delivery within 5 km (per 2 parcels)',
        href: '/',
        external: false,
        ctaText: 'Go to Home Page',
    },
];

export default function LinkListPage() {
    const [openId, setOpenId] = useState('brochure');
    const [copiedId, setCopiedId] = useState(null);

    const toggleItem = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    const handleCopy = async (item) => {
        try {
            const fullUrl =
                typeof window !== 'undefined' && item.href.startsWith('/')
                    ? `${window.location.origin}${item.href}`
                    : item.href;
            await navigator.clipboard.writeText(fullUrl);
            setCopiedId(item.id);
            setTimeout(() => setCopiedId(null), 2000);
        } catch {
            setCopiedId(null);
        }
    };

    return (
        <div className="min-h-screen bg-warmcream px-4 py-10 text-charcoal sm:px-6">
            <main className="mx-auto w-full max-w-xl">
                {/* Brand Header */}
                <header className="mb-8 rounded-2xl border border-blushtint bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-blushtint bg-warmcream shadow-2xs">
                        <img
                            src="/icons/logo192.png"
                            alt="Assafa Delicacy Logo"
                            className="h-14 w-14 rounded-full object-cover"
                        />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                        Mylapore, Chennai • Individual &amp; Group Drops
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                        Assafa Delicacy
                    </h1>
                    <p className="mt-1 text-sm font-semibold text-forestgreen">
                        Culinary Engineering, Digitally Delicious
                    </p>
                    <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                        Tap any option below to download our brochure or open our direct links.
                    </p>
                </header>

                {/* Expandable Link List */}
                <section aria-label="Assafa Delicacy links and brochure" className="space-y-3">
                    {LINK_ITEMS.map((item) => {
                        const isOpen = openId === item.id;
                        const isCopied = copiedId === item.id;

                        return (
                            <div
                                key={item.id}
                                className="overflow-hidden rounded-2xl border border-blushtint bg-white shadow-2xs transition"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`panel-${item.id}`}
                                    onClick={() => toggleItem(item.id)}
                                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-warmcream/70"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-sm font-bold text-charcoal sm:text-base">
                                                {item.label}
                                            </span>
                                            <span className="rounded-full bg-blushtint px-2.5 py-0.5 text-[11px] font-bold text-darkcoral">
                                                {item.badge}
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-xs text-forestgreen">{item.summary}</p>
                                    </div>

                                    <span
                                        aria-hidden="true"
                                        className={`shrink-0 text-sm font-bold text-darkcoral transition-transform ${isOpen ? 'rotate-180' : ''
                                            }`}
                                    >
                                        ▾
                                    </span>
                                </button>

                                {isOpen && (
                                    <div
                                        id={`panel-${item.id}`}
                                        className="border-t border-blushtint bg-warmcream/50 px-5 py-4"
                                    >
                                        <p className="mb-3 text-xs text-charcoal/85">{item.detail}</p>

                                        <div className="flex flex-wrap items-center gap-2.5">
                                            {item.download ? (
                                                <a
                                                    href={item.href}
                                                    download={item.download}
                                                    className="inline-flex items-center justify-center rounded-full bg-darkcoral px-4 py-2 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                                                >
                                                    {item.ctaText}
                                                </a>
                                            ) : item.href.startsWith('/') ? (
                                                <Link
                                                    href={item.href}
                                                    className="inline-flex items-center justify-center rounded-full bg-darkcoral px-4 py-2 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                                                >
                                                    {item.ctaText}
                                                </Link>
                                            ) : (
                                                <a
                                                    href={item.href}
                                                    target={item.external ? '_blank' : undefined}
                                                    rel={item.external ? 'noopener noreferrer' : undefined}
                                                    className="inline-flex items-center justify-center rounded-full bg-darkcoral px-4 py-2 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                                                >
                                                    {item.ctaText}
                                                </a>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => handleCopy(item)}
                                                className="cursor-pointer rounded-full border border-forestgreen/25 bg-white px-3.5 py-2 text-xs font-semibold text-charcoal transition hover:bg-blushtint/50"
                                            >
                                                {isCopied ? 'Copied!' : 'Copy Link'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </section>

                {/* Quick Navigation */}
                <footer className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-forestgreen">
                    <Link href="/" className="hover:text-darkcoral hover:underline">
                        Home
                    </Link>
                    <span>•</span>
                    <Link href="/todays-menu-update" className="hover:text-darkcoral hover:underline">
                        Today&apos;s Hot Meal
                    </Link>
                    <span>•</span>
                    <Link href="/meal-subscription" className="hover:text-darkcoral hover:underline">
                        Meal Subscription
                    </Link>
                    <span>•</span>
                    <Link href="/party-orders" className="hover:text-darkcoral hover:underline">
                        Party Orders
                    </Link>
                </footer>
            </main>
        </div>
    );
}