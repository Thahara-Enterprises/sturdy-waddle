'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Cta from '../../components/cta';
import Footer from '../../components/footer';

const INITIAL_REVIEWS = [
    {
        id: 'rev-1',
        name: 'Shahul Hameed',
        location: 'Indira Nagar',
        category: 'meals',
        dishTag: 'Mutton Gravy',
        quote:
            'Mutton gravy was very delicious with all the spices mixed to perfection—especially the subtle touch of potato that gave it an authentic South Tamil Nadu taste.',
    },
    {
        id: 'rev-2',
        name: 'Aysha Maryam',
        location: 'Mandaveli',
        category: 'meals',
        dishTag: 'Mandi',
        quote: 'Loved the mandi—it was very flavorful, comforting, and aromatic.',
    },
    {
        id: 'rev-3',
        name: 'Alimuddin',
        location: 'Royapettah',
        category: 'meals',
        dishTag: 'White Biriyani',
        quote: 'Maa Shaa Allah, white biriyani was truly delicious with rich homemade warmth.',
    },
];

const INITIAL_FAQS = [
    {
        id: 'qa-1',
        category: 'orders',
        question: 'What is a Homemade Food Cloud Kitchen?',
        answer:
            'It is a kitchen unlike a typical restaurant kitchen—food is prepared with homemade care, authentic flavors, and takeaway or online delivery options.',
    },
    {
        id: 'qa-2',
        category: 'delivery',
        question: 'What are the daily cutoff times for Today’s Hot Meal?',
        answer:
            'Same-day hot meal orders follow 10:00 AM for lunch and 6:00 PM for dinner. Upcoming dates can also be planned starting from tomorrow.',
    },
    {
        id: 'qa-3',
        category: 'delivery',
        question: 'How does delivery work around Mylapore and Chennai?',
        answer:
            'Free delivery is offered within 5 km of our cloud kitchen (and per 2 parcels). For other Chennai locations, delivery charges apply based on Porter app rates.',
    },
    {
        id: 'qa-4',
        category: 'subscriptions',
        question: 'Do you offer weekly, monthly, and corporate meal plans?',
        answer:
            'Yes, we offer daily, weekly, and monthly homemade meal plans as well as corporate meals (minimum 20 meals per daily order).',
    },
    {
        id: 'qa-5',
        category: 'orders',
        question: 'Are special dietary options like keto available?',
        answer:
            'Around 70% of our dinner menu options are keto-friendly, alongside daily vegetarian and non-vegetarian homemade choices.',
    },
    {
        id: 'qa-6',
        category: 'sweets',
        question: 'Can I order halwas in custom flavors or bulk quantities?',
        answer:
            'Yes—visit Halwa Corner for Gajar, Badam, Kaju, Pistachio, Bread, Beetroot, Coconut, Suji, or custom and bulk orders.',
    },
];

const CATEGORY_FILTERS = [
    { id: 'all', label: 'All Topics' },
    { id: 'meals', label: 'Meals & Dishes' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'delivery', label: 'Delivery & Cutoffs' },
    { id: 'sweets', label: 'Halwa & Bulk' },
    { id: 'orders', label: 'General & Ordering' },
];

export default function ReviewsAndFaqPage() {
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'reviews' | 'qa'
    const [category, setCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [openFaqIds, setOpenFaqIds] = useState(() => new Set(['qa-1', 'qa-2']));

    const normalizedQuery = search.trim().toLowerCase();

    const filteredReviews = useMemo(() => {
        return INITIAL_REVIEWS.filter((item) => {
            const matchesCat = category === 'all' || item.category === category;
            const matchesText =
                !normalizedQuery ||
                item.name.toLowerCase().includes(normalizedQuery) ||
                item.location.toLowerCase().includes(normalizedQuery) ||
                item.dishTag.toLowerCase().includes(normalizedQuery) ||
                item.quote.toLowerCase().includes(normalizedQuery);
            return matchesCat && matchesText;
        });
    }, [category, normalizedQuery]);

    const filteredFaqs = useMemo(() => {
        return INITIAL_FAQS.filter((item) => {
            const matchesCat = category === 'all' || item.category === category;
            const matchesText =
                !normalizedQuery ||
                item.question.toLowerCase().includes(normalizedQuery) ||
                item.answer.toLowerCase().includes(normalizedQuery);
            return matchesCat && matchesText;
        });
    }, [category, normalizedQuery]);

    const toggleFaq = (id) => {
        setOpenFaqIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const showReviews = activeTab === 'all' || activeTab === 'reviews';
    const showFaqs = activeTab === 'all' || activeTab === 'qa';

    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <header className="mb-8 rounded-3xl border border-blushtint bg-white p-6 text-center shadow-sm sm:p-10">
                    <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                        Assafa Delicacy • Customer Stories &amp; Answers
                    </p>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl">
                        Customer Testimonials &amp; Frequently Asked Questions
                    </h1>
                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forestgreen sm:text-base">
                        Browse real feedback from customers across Chennai and find quick answers
                        about cutoffs, delivery zones, meal subscriptions, and halwas.
                    </p>

                    <nav
                        aria-label="Switch between testimonials and questions"
                        className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-blushtint bg-warmcream p-1.5"
                    >
                        <button
                            type="button"
                            onClick={() => setActiveTab('all')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${activeTab === 'all'
                                    ? 'bg-darkcoral text-warmcream'
                                    : 'text-charcoal hover:bg-blushtint/60'
                                }`}
                        >
                            Everything ({filteredReviews.length + filteredFaqs.length})
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('reviews')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${activeTab === 'reviews'
                                    ? 'bg-darkcoral text-warmcream'
                                    : 'text-charcoal hover:bg-blushtint/60'
                                }`}
                        >
                            Testimonials ({filteredReviews.length})
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('qa')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${activeTab === 'qa'
                                    ? 'bg-darkcoral text-warmcream'
                                    : 'text-charcoal hover:bg-blushtint/60'
                                }`}
                        >
                            Q&amp;A ({filteredFaqs.length})
                        </button>
                    </nav>
                </header>

                <section
                    aria-label="Filter testimonials and questions"
                    className="mb-10 rounded-2xl border border-blushtint bg-white p-4 shadow-xs sm:p-5"
                >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="w-full lg:max-w-sm">
                            <label htmlFor="qa-review-search" className="sr-only">
                                Search testimonials and questions
                            </label>
                            <input
                                id="qa-review-search"
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search biriyani, mandi, cutoff, delivery..."
                                className="w-full rounded-full border border-forestgreen/25 bg-warmcream/60 px-4 py-2.5 text-sm text-charcoal placeholder:text-forestgreen/70 focus:border-darkcoral focus:bg-white focus:outline-none focus:ring-2 focus:ring-decorativecoral/30"
                            />
                        </div>

                        <ul className="flex flex-wrap gap-2" aria-label="Filter by topic">
                            {CATEGORY_FILTERS.map((cat) => {
                                const active = category === cat.id;
                                return (
                                    <li key={cat.id}>
                                        <button
                                            type="button"
                                            onClick={() => setCategory(cat.id)}
                                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${active
                                                    ? 'bg-sagegreen text-charcoal shadow-2xs'
                                                    : 'border border-blushtint bg-warmcream text-charcoal hover:bg-blushtint/60'
                                                }`}
                                        >
                                            {cat.label}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>

                {showReviews && (
                    <section aria-labelledby="reviews-section-heading" className="mb-12">
                        <header className="mb-5 flex items-center justify-between gap-2">
                            <h2
                                id="reviews-section-heading"
                                className="text-xl font-bold text-charcoal sm:text-2xl"
                            >
                                Customer Testimonials
                            </h2>
                            <span className="rounded-full bg-blushtint px-3 py-1 text-xs font-bold text-darkcoral">
                                {filteredReviews.length} shown
                            </span>
                        </header>

                        {filteredReviews.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                                {filteredReviews.map((rev) => (
                                    <article
                                        key={rev.id}
                                        className="flex flex-col justify-between rounded-2xl border border-blushtint bg-white p-6 shadow-sm"
                                    >
                                        <figure className="flex h-full flex-col justify-between">
                                            <div>
                                                <span className="inline-block rounded-full bg-blushtint px-3 py-0.5 text-[11px] font-bold text-darkcoral">
                                                    {rev.dishTag}
                                                </span>
                                                <blockquote className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                                                    <p>&ldquo;{rev.quote}&rdquo;</p>
                                                </blockquote>
                                            </div>

                                            <figcaption className="mt-5 border-t border-blushtint pt-3.5">
                                                <span className="block text-sm font-bold text-charcoal">
                                                    {rev.name}
                                                </span>
                                                <span className="block text-xs text-forestgreen">
                                                    {rev.location}
                                                </span>
                                            </figcaption>
                                        </figure>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-2xl border border-blushtint bg-white p-6 text-sm text-forestgreen">
                                No testimonials matched your current filter.
                            </p>
                        )}
                    </section>
                )}

                {showFaqs && (
                    <section
                        aria-labelledby="qa-section-heading"
                        className="rounded-3xl border border-blushtint bg-blushtint/55 p-5 sm:p-8"
                    >
                        <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
                            <h2
                                id="qa-section-heading"
                                className="text-xl font-bold text-charcoal sm:text-2xl"
                            >
                                Questions &amp; Answers
                            </h2>
                            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-darkcoral">
                                {filteredFaqs.length} questions
                            </span>
                        </header>

                        {filteredFaqs.length > 0 ? (
                            <dl className="space-y-3">
                                {filteredFaqs.map((qa) => {
                                    const isOpen = openFaqIds.has(qa.id);
                                    return (
                                        <div
                                            key={qa.id}
                                            className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-xs"
                                        >
                                            <dt>
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    onClick={() => toggleFaq(qa.id)}
                                                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-charcoal sm:text-base"
                                                >
                                                    <span>{qa.question}</span>
                                                    <span
                                                        aria-hidden="true"
                                                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blushtint text-sm font-extrabold text-darkcoral"
                                                    >
                                                        {isOpen ? '−' : '+'}
                                                    </span>
                                                </button>
                                            </dt>
                                            {isOpen && (
                                                <dd className="border-t border-blushtint/70 bg-warmcream/45 px-5 py-3.5 text-xs leading-relaxed text-forestgreen sm:text-sm">
                                                    {qa.answer}
                                                </dd>
                                            )}
                                        </div>
                                    );
                                })}
                            </dl>
                        ) : (
                            <p className="rounded-2xl bg-white p-6 text-sm text-forestgreen">
                                No questions matched your current filter.
                            </p>
                        )}

                        <nav
                            aria-label="Order and subscription shortcuts"
                            className="mt-6 flex flex-wrap gap-3 pt-2"
                        >
                            <Link
                                href="/todays-menu-update"
                                className="inline-flex items-center justify-center rounded-full border border-darkcoral/30 bg-white px-4 py-2 text-xs font-bold text-charcoal hover:bg-warmcream sm:text-sm"
                            >
                                Today&apos;s Hot Meal
                            </Link>
                            <Link
                                href="/meal-subscription"
                                className="inline-flex items-center justify-center rounded-full bg-darkcoral px-5 py-2 text-xs font-bold text-warmcream hover:bg-decorativecoral sm:text-sm"
                            >
                                Meal Subscription
                            </Link>
                            <Link
                                href="/halwa-corner"
                                className="inline-flex items-center justify-center rounded-full bg-sagegreen/25 px-4 py-2 text-xs font-bold text-charcoal hover:bg-sagegreen/40 sm:text-sm"
                            >
                                Halwa Corner
                            </Link>
                        </nav>
                    </section>
                )}

                <div className="mt-12">
                    <Cta />
                </div>
            </main>

            <Footer />
        </div>
    );
}