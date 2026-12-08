'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Cta from '../../components/cta';
import Footer from '../../components/footer';
import MealSubscriptionModal from '../../components/MealSubscriptionModal';

const LUNCH_ROTATION = [
    {
        name: 'Boti Gravy & Rice Combo',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Boti gravy, rasam, white rice',
    },
    {
        name: 'Mutton Liver & Paruppu Meal',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Plain paruppu, mutton liver curry, poriyal, rasam, white rice',
    },
    {
        name: 'Chicken Salna Lunch Box',
        price: '₹ 210',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Chicken salna, poriyal, rasam, white rice',
    },
    {
        name: 'Mutton Afghani Pulao Set',
        price: '₹ 250',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Mutton afghani pulao, dates tamarind chutney, mint chutney, cucumber curd',
    },
    {
        name: 'Crab Gravy & Soup Meal',
        price: '₹ 260',
        tag: 'Seafood',
        diet: 'non-veg',
        description: 'Crab gravy, crab soup, poriyal, white rice',
    },
    {
        name: 'Bahara Rice & Salna Combo',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Bahara rice, chicken salna, dalcha',
    },
    {
        name: 'Beef Chukka Meals',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Beef chukka, paruppu, rasam, white rice',
    },
    {
        name: 'Thala Kari Salna Combo',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Thala kari salna, poriyal, white rice',
    },
    {
        name: 'Prawn Cheppang Kelangu Meal',
        price: '₹ 240',
        tag: 'Seafood',
        diet: 'non-veg',
        description: 'Prawn cheppang kelangu, prawn kootu, rasam, white rice',
    },
    {
        name: 'Chicken Mandi Plate',
        price: '₹ 250',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Chicken mandi, veg gravy',
    },
    {
        name: 'Pepper Chicken & Sambar Meal',
        price: '₹ 210',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Sambar, pepper chicken, poriyal, rasam, white rice',
    },
    {
        name: 'Ghee Rice & Tikka Masala',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Ghee rice and chicken tikka masala',
    },
    {
        name: 'Nethili Meen Lunch Combo',
        price: '₹ 220',
        tag: 'Seafood',
        diet: 'non-veg',
        description: 'Nethili meen gravy, nethili meen fry, poriyal, rasam, white rice',
    },
];

const DINNER_ROTATION = [
    {
        name: 'Mutton Gravy & Ghee Phulka',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Slow-simmered mutton gravy served with soft ghee phulkas',
    },
    {
        name: 'Chicken Gravy & Ghee Phulka',
        price: '₹ 200',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Homestyle chicken gravy with warm ghee phulkas',
    },
    {
        name: 'Fish Gravy & Ghee Phulka',
        price: '₹ 210',
        tag: 'Seafood',
        diet: 'non-veg',
        description: 'Tangy coastal fish curry paired with ghee phulkas',
    },
    {
        name: 'Prawn Mushroom Capsicum Semi Gravy',
        price: '₹ 240',
        tag: 'Seafood',
        diet: 'non-veg',
        description: 'Prawn mushroom capsicum semi gravy with ghee phulka',
    },
    {
        name: 'Mutton Keema Dal & Phulka',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Mutton keema dal with ghee phulka',
    },
    {
        name: 'Pepper Chicken & Ghee Phulka',
        price: '₹ 210',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Crushed black pepper chicken with ghee phulka',
    },
    {
        name: 'Afghani Chicken & Ghee Phulka',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Creamy afghani chicken with ghee phulka',
    },
    {
        name: 'Mapillai Pangan & Ghee Phulka',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'South Indian mapillai pangan with ghee phulka',
    },
    {
        name: 'Hariyali Chicken & Ghee Phulka',
        price: '₹ 220',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Herb & mint marinated chicken with ghee phulka',
    },
    {
        name: 'Butter Chicken & Ghee Phulka',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Velvety tomato-butter chicken gravy with ghee phulka',
    },
    {
        name: 'Chicken Tikka Masala & Phulka',
        price: '₹ 230',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Char-spiced chicken tikka masala with ghee phulka',
    },
    {
        name: 'Murthabak & Mayonnaise',
        price: '₹ 190',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Chicken murthabak / mutton murthabak served with mayonnaise',
    },
    {
        name: 'Aatukkal Paya & Ghee Phulka',
        price: '₹ 240',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Traditional aatukkal paya soup-gravy with ghee phulka',
    },
    {
        name: 'Mutton Malai Kofta & Phulka',
        price: '₹ 240',
        tag: 'Non-Veg',
        diet: 'non-veg',
        description: 'Mutton malai kofta in rich gravy with ghee phulka',
    },
];

const VEG_UNDER_150_ROTATION = [
    {
        name: 'Classic South Indian Veg Thali',
        price: '₹ 140',
        tag: 'Veg • ₹140',
        diet: 'veg',
        description: 'Sambar, kara kulambu, kootu, poriyal, rasam, curd & white rice',
    },
    {
        name: 'Dal Makhani & 3 Ghee Phulkas',
        price: '₹ 145',
        tag: 'Veg • ₹145',
        diet: 'veg',
        description: 'Creamy black lentil dal with 3 warm ghee phulkas & pickle',
    },
    {
        name: 'Paneer Bhurji & 3 Chapathi Combo',
        price: '₹ 150',
        tag: 'Veg • ₹150',
        diet: 'veg',
        description: 'Spiced scrambled paneer bhurji, 3 homestyle chapathis & salad',
    },
    {
        name: 'Mushroom Masala & Lemon Rice Bowl',
        price: '₹ 150',
        tag: 'Veg • ₹150',
        diet: 'veg',
        description: 'Homestyle button mushroom masala served with zesty lemon rice',
    },
    {
        name: 'Chana Masala & Jeera Pulao',
        price: '₹ 135',
        tag: 'Veg • ₹135',
        diet: 'veg',
        description: 'Punjabi-style spiced chickpea curry with fragrant jeera rice',
    },
    {
        name: 'Veg Kurma & Parotta / Phulka Set',
        price: '₹ 140',
        tag: 'Veg • ₹140',
        diet: 'veg',
        description: 'Mixed vegetable coconut kurma with 2 phulkas or 1 flaky parotta',
    },
];

const EPOCH_MS = Date.UTC(2026, 0, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const LUNCH_CUTOFF_HOUR = 10; // 10:00 AM
const DINNER_CUTOFF_HOUR = 18; // 6:00 PM

function startOfLocalDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getDayIndexSinceEpoch(localMidnightDate) {
    const utcMidnight = Date.UTC(
        localMidnightDate.getFullYear(),
        localMidnightDate.getMonth(),
        localMidnightDate.getDate()
    );
    return Math.floor((utcMidnight - EPOCH_MS) / DAY_MS);
}

function formatFullDate(date) {
    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatIsoDateInput(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function MealSlotCard({
    title,
    cutoffLabel,
    isClosed,
    items,
    onOrderItem,
}) {
    return (
        <article
            className={`rounded-2xl border p-5 shadow-md sm:p-6 ${isClosed
                    ? 'border-forestgreen/20 bg-white/85'
                    : 'border-blushtint bg-white'
                }`}
        >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-blushtint pb-3">
                <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sagegreen">
                        {cutoffLabel}
                    </span>
                    <h2 className="mt-0.5 text-xl font-bold text-charcoal sm:text-2xl">
                        {title}
                    </h2>
                </div>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${isClosed
                            ? 'bg-blushtint text-darkcoral'
                            : 'bg-sagegreen/25 text-charcoal'
                        }`}
                >
                    {isClosed ? 'Cutoff Passed' : 'Open for Today'}
                </span>
            </div>

            <ul className="space-y-3.5">
                {items.map((item, idx) => {
                    const isVeg = item.diet === 'veg';
                    return (
                        <li
                            key={`${title}-${item.name}-${idx}`}
                            className="rounded-xl border border-blushtint/80 bg-warmcream/55 p-4"
                        >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-charcoal sm:text-lg">
                                            {item.name}
                                        </h3>
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isVeg
                                                    ? 'bg-sagegreen/25 text-charcoal'
                                                    : 'bg-blushtint text-darkcoral'
                                                }`}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={`h-2 w-2 rounded-full ${isVeg ? 'bg-sagegreen' : 'bg-darkcoral'
                                                    }`}
                                            />
                                            {item.tag}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-forestgreen sm:text-sm">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                                    <span className="text-base font-extrabold text-darkcoral sm:text-lg">
                                        {item.price}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => onOrderItem(item)}
                                        className="cursor-pointer rounded-full bg-darkcoral px-4 py-1.5 text-xs font-bold text-warmcream transition hover:bg-decorativecoral"
                                    >
                                        {isClosed ? 'Book For Tomorrow' : 'Order / Subscribe'}
                                    </button>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </article>
    );
}

export default function TodaysMenuUpdatePage() {
    const [dietFilter, setDietFilter] = useState('all');
    const [modalOpen, setModalOpen] = useState(false);
    const [modalPlan, setModalPlan] = useState('Homemade Non-Veg Meal Subscription');
    const [modalStartDate, setModalStartDate] = useState('');
    const [modalSummary, setModalSummary] = useState('');

    const now = useMemo(() => new Date(), []);
    const todayStart = useMemo(() => startOfLocalDay(now), [now]);
    const tomorrowStart = useMemo(
        () =>
            new Date(
                todayStart.getFullYear(),
                todayStart.getMonth(),
                todayStart.getDate() + 1
            ),
        [todayStart]
    );

    const todayIso = useMemo(() => formatIsoDateInput(todayStart), [todayStart]);
    const tomorrowIso = useMemo(
        () => formatIsoDateInput(tomorrowStart),
        [tomorrowStart]
    );

    const rotationStep = useMemo(
        () => getDayIndexSinceEpoch(todayStart),
        [todayStart]
    );

    const lunchItem =
        LUNCH_ROTATION[
        ((rotationStep % LUNCH_ROTATION.length) + LUNCH_ROTATION.length) %
        LUNCH_ROTATION.length
        ];
    const dinnerItem =
        DINNER_ROTATION[
        ((rotationStep % DINNER_ROTATION.length) + DINNER_ROTATION.length) %
        DINNER_ROTATION.length
        ];
    const vegItem =
        VEG_UNDER_150_ROTATION[
        ((rotationStep % VEG_UNDER_150_ROTATION.length) +
            VEG_UNDER_150_ROTATION.length) %
        VEG_UNDER_150_ROTATION.length
        ];

    const lunchCutoffPassed = now.getHours() >= LUNCH_CUTOFF_HOUR;
    const dinnerCutoffPassed = now.getHours() >= DINNER_CUTOFF_HOUR;
    const allCutoffsPassed = lunchCutoffPassed && dinnerCutoffPassed;

    const lunchItems = useMemo(() => {
        const candidates = dietFilter === 'veg' ? [vegItem] : [lunchItem, vegItem];
        return dietFilter === 'all'
            ? candidates
            : candidates.filter((item) => item.diet === dietFilter);
    }, [dietFilter, lunchItem, vegItem]);

    const dinnerItems = useMemo(() => {
        const candidates = dietFilter === 'veg' ? [vegItem] : [dinnerItem, vegItem];
        return dietFilter === 'all'
            ? candidates
            : candidates.filter((item) => item.diet === dietFilter);
    }, [dietFilter, dinnerItem, vegItem]);

    const openOrderModal = ({ item, slotLabel, forceTomorrow = false }) => {
        const targetDate = forceTomorrow ? tomorrowIso : todayIso;
        const isVeg = item?.diet === 'veg';
        setModalPlan(
            isVeg
                ? 'Daily Homemade Veg Tiffin Plan'
                : 'Homemade Non-Veg Meal Subscription'
        );
        setModalStartDate(targetDate);
        setModalSummary(
            `${forceTomorrow ? 'Tomorrow' : "Today's Hot Meal"} (${slotLabel}) • ${item?.name || ''
            } (${item?.price || ''})`
        );
        setModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
                {/* Page Header */}
                <header className="mb-10 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-darkcoral">
                        Assafa Delicacy • Fresh Homemade Kitchen in Chennai
                    </p>
                    <h1 className="mx-auto max-w-4xl text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-3xl lg:text-4xl lg:leading-tight">
                        Today&apos;s Hot Meal — {formatFullDate(todayStart)}
                    </h1>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-forestgreen sm:text-base">
                        Same-day hot meal cutoffs are{' '}
                        <strong className="font-bold text-charcoal">10:00 AM</strong> for lunch
                        and <strong className="font-bold text-charcoal">6:00 PM</strong> for
                        dinner. Also browse the full day-wise schedule on{' '}
                        <Link
                            href="/meal-subscription"
                            className="font-bold text-darkcoral underline hover:text-decorativecoral"
                        >
                            Meal Subscription
                        </Link>
                        .
                    </p>

                    {/* Dietary Filter Pills */}
                    <div
                        role="group"
                        aria-label="Filter today's hot meal by diet"
                        className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-blushtint bg-white p-1.5 shadow-xs"
                    >
                        <button
                            type="button"
                            onClick={() => setDietFilter('all')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${dietFilter === 'all'
                                    ? 'bg-darkcoral text-warmcream'
                                    : 'text-charcoal hover:bg-blushtint/60'
                                }`}
                        >
                            All Menus
                        </button>
                        <button
                            type="button"
                            onClick={() => setDietFilter('non-veg')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${dietFilter === 'non-veg'
                                    ? 'bg-darkcoral text-warmcream'
                                    : 'text-charcoal hover:bg-blushtint/60'
                                }`}
                        >
                            Non-Veg &amp; Seafood
                        </button>
                        <button
                            type="button"
                            onClick={() => setDietFilter('veg')}
                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${dietFilter === 'veg'
                                    ? 'bg-sagegreen text-charcoal'
                                    : 'text-charcoal hover:bg-sagegreen/20'
                                }`}
                        >
                            Veg Under ₹150
                        </button>
                    </div>
                </header>

                {/* Cutoff Status Alert */}
                <section aria-label="Today's order cutoff status" className="mb-8">
                    <div
                        role="status"
                        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 shadow-xs sm:flex-row sm:items-center ${allCutoffsPassed
                                ? 'border-darkcoral/35 bg-blushtint'
                                : 'border-sagegreen/50 bg-white'
                            }`}
                    >
                        <div>
                            <p className="text-sm font-bold text-darkcoral sm:text-base">
                                {allCutoffsPassed
                                    ? "Today's 10:00 AM lunch & 6:00 PM dinner cutoffs have passed."
                                    : `Lunch Cutoff: 10:00 AM (${lunchCutoffPassed ? 'Closed' : 'Open'
                                    }) • Dinner Cutoff: 6:00 PM (${dinnerCutoffPassed ? 'Closed' : 'Open'
                                    })`}
                            </p>
                            <p className="mt-1 text-xs text-charcoal/85 sm:text-sm">
                                Need meals for upcoming days or a monthly/weekly plan? Open the full
                                schedule and subscription form on{' '}
                                <Link
                                    href="/meal-subscription"
                                    className="font-bold text-darkcoral underline"
                                >
                                    Meal Subscription
                                </Link>
                                .
                            </p>
                        </div>

                        <Link
                            href="/meal-subscription"
                            className="inline-flex shrink-0 items-center justify-center rounded-full bg-darkcoral px-5 py-2.5 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                        >
                            View Day-Wise Schedule
                        </Link>
                    </div>
                </section>

                {/* Lunch & Dinner Slots */}
                <section
                    aria-label="Today's lunch and dinner menu"
                    className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2"
                >
                    <MealSlotCard
                        title="Today's Lunch Menu"
                        cutoffLabel="10:00 AM Order Cutoff"
                        isClosed={lunchCutoffPassed}
                        items={lunchItems}
                        onOrderItem={(item) =>
                            openOrderModal({
                                item,
                                slotLabel: 'Lunch',
                                forceTomorrow: lunchCutoffPassed,
                            })
                        }
                    />

                    <MealSlotCard
                        title="Today's Dinner Menu"
                        cutoffLabel="6:00 PM Order Cutoff"
                        isClosed={dinnerCutoffPassed}
                        items={dinnerItems}
                        onOrderItem={(item) =>
                            openOrderModal({
                                item,
                                slotLabel: 'Dinner',
                                forceTomorrow: dinnerCutoffPassed,
                            })
                        }
                    />
                </section>

                <Cta />
            </main>

            <MealSubscriptionModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                defaultPlan={modalPlan}
                defaultStartDate={modalStartDate}
                selectedMealSummary={modalSummary}
            />

            <Footer />
        </div>
    );
}