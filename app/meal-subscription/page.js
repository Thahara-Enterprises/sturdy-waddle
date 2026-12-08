'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import PricingCard from '../../components/pricing';
import Cta from '../../components/cta';
import Footer from '../../components/footer';
import MealSubscriptionModal from '../../components/MealSubscriptionModal';
import MealMenuTables from '../../components/MealMenuTables';

const CORPORATE_AND_CHENNAI_HUBS = [
    {
        name: 'Small & Mid-Sized Companies, Offices & Clinics',
        zone: '20+ Meals Per Daily Order • All Business Types',
        note: 'Daily ₹150 meals for local companies, startups, clinics, showrooms, and teams across Chennai.',
    },
    {
        name: 'TIDEL Park (Taramani) & OMR IT Parks',
        zone: 'Taramani, Perungudi & Thoraipakkam',
        note: 'Batch lunch & team meal delivery for TIDEL Park Taramani, Ramanujan IT City, Ascendas, Global Infocity & Chennai One.',
    },
    {
        name: 'TIDEL Park Pattabiram & West Chennai',
        zone: 'Pattabiram, Ambattur & Porur',
        note: 'Scheduled bulk & corporate meal coordination for offices and industrial/commercial teams.',
    },
    {
        name: 'Central & South Chennai Neighborhoods',
        zone: 'Mylapore, Alwarpet, Guindy, Adyar & Anna Salai',
        note: 'Free delivery within 5 km and per 2 parcels around our cloud kitchen; Porter rates apply beyond.',
    },
];

const CHENNAI_AREAS_LIST = [
    'Mylapore', 'Triplicane', 'Royapettah', 'R A Puram', 'Thousand Lights',
    'Pattinambakkam', 'Mirsahibpet', 'Nandanam', 'Adyar', 'Santhome',
    'Balaji Nagar', 'Dr. MGR Janaki College', 'Alwarpet', 'Valleeswaran Thottam',
    'Chepauk', 'Gopalapuram', 'Anna Salai', 'City Center', 'Kailasapuram Mylapore',
    'Abhiramapuram', 'Teynampet', 'Ice House', 'Krishnampet', 'Vadapalani',
    'T Nagar', 'Velachery', 'Sholinganalur', 'Nungambakkam', 'Villivakkam',
    'Ayanavaram', 'Anna Nagar', 'Thoraipakkam', 'Tambaram', 'Pallavaram',
    'Pammal', 'Chrompet', 'Perungalathur',
];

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

// Anchor rotation to a fixed epoch day so menus rotate continuously across days/months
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

function formatShortDate(date) {
    return date.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    });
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

function buildDaySchedule({ offsetFromToday, now, todayStart, tomorrowStart, dietFilter }) {
    const dayDate = new Date(
        todayStart.getFullYear(),
        todayStart.getMonth(),
        todayStart.getDate() + offsetFromToday
    );
    const rotationStep = getDayIndexSinceEpoch(dayDate);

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

    const isToday = dayDate.getTime() === todayStart.getTime();
    const isTomorrow = dayDate.getTime() === tomorrowStart.getTime();
    const isPastDay = dayDate.getTime() < todayStart.getTime();

    const lunchCutoffPassed = isToday && now.getHours() >= LUNCH_CUTOFF_HOUR;
    const dinnerCutoffPassed = isToday && now.getHours() >= DINNER_CUTOFF_HOUR;
    const allTodayCutoffsPassed = isToday && lunchCutoffPassed && dinnerCutoffPassed;

    const lunchCandidates = dietFilter === 'veg' ? [vegItem] : [lunchItem, vegItem];
    const dinnerCandidates = dietFilter === 'veg' ? [vegItem] : [dinnerItem, vegItem];

    const filteredLunch =
        dietFilter === 'all'
            ? lunchCandidates
            : lunchCandidates.filter((item) => item.diet === dietFilter);

    const filteredDinner =
        dietFilter === 'all'
            ? dinnerCandidates
            : dinnerCandidates.filter((item) => item.diet === dietFilter);

    return {
        key: formatIsoDateInput(dayDate),
        offsetFromToday,
        date: dayDate,
        shortLabel: isToday
            ? `Today's Hot Meal • ${formatShortDate(dayDate)}`
            : isTomorrow
                ? `Tomorrow • ${formatShortDate(dayDate)}`
                : formatShortDate(dayDate),
        fullLabel: formatFullDate(dayDate),
        monthLabel: now.toLocaleDateString('en-IN', { month: 'long' }),
        isToday,
        isTomorrow,
        isPastDay,
        lunchCutoffPassed,
        dinnerCutoffPassed,
        allTodayCutoffsPassed,
        lunchItems: filteredLunch,
        dinnerItems: filteredDinner,
        vegSpecial: vegItem,
    };
}

function MealSlotBlock({ slotTitle, badgeText, items, isPastDay }) {
    return (
        <div
            className={`rounded-xl border p-4 ${isPastDay
                ? 'border-forestgreen/20 bg-warmcream/70 opacity-80'
                : 'border-blushtint bg-warmcream/50'
                }`}
        >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-blushtint pb-2">
                <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sagegreen">
                        {badgeText}
                    </span>
                    <h4 className="text-lg font-bold text-charcoal">{slotTitle}</h4>
                </div>
            </div>

            <ul className="space-y-3">
                {items.map((item, idx) => {
                    const isVeg = item.diet === 'veg';
                    return (
                        <li
                            key={`${slotTitle}-${item.name}-${idx}`}
                            className="rounded-lg bg-white p-3.5 shadow-2xs"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-bold text-charcoal sm:text-base">
                                            {item.name}
                                        </span>
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${isVeg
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

                                <span className="shrink-0 text-sm font-extrabold text-darkcoral sm:text-base">
                                    {item.price}
                                </span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function MealSubscriptionPage() {
    const [dietFilter, setDietFilter] = useState('all');
    // 0 = Today's Hot Meal, 1 = Tomorrow, 2..7 = Upcoming days
    const [selectedOffset, setSelectedOffset] = useState(0);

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

    const tomorrowIso = useMemo(
        () => formatIsoDateInput(tomorrowStart),
        [tomorrowStart]
    );

    const openModalWithContext = ({
        plan = 'Homemade Non-Veg Meal Subscription',
        startDate = tomorrowIso,
        summary = '',
    }) => {
        setModalPlan(plan);
        setModalStartDate(startDate || tomorrowIso);
        setModalSummary(summary);
        setModalOpen(true);
    };

    const dayTabs = useMemo(() => {
        const offsets = [0, 1, 2, 3, 4, 5, 6, 7];
        return offsets.map((offset) =>
            buildDaySchedule({
                offsetFromToday: offset,
                now,
                todayStart,
                tomorrowStart,
                dietFilter,
            })
        );
    }, [now, todayStart, tomorrowStart, dietFilter]);

    const activeDay =
        dayTabs.find((d) => d.offsetFromToday === selectedOffset) || dayTabs[0];

    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
                {/* Page Header */}
                <header className="mb-10 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-darkcoral">
                        Fresh Homemade Food in Chennai • Today&apos;s Hot Meal &amp; Subscriptions
                    </p>
                    <h1 className="mx-auto max-w-4xl text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-3xl lg:text-4xl lg:leading-tight">
                        {activeDay.monthLabel} Day-Wise Meal Plan &amp; Today&apos;s Hot Meal
                    </h1>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-forestgreen sm:text-base">
                        View Today&apos;s Hot Meal or pick an upcoming date starting from tomorrow
                        for rotating lunch, dinner, and ₹150 vegetarian menus. Same-day cutoffs
                        are 10:00 AM for lunch and 6:00 PM for dinner.
                    </p>


                </header>

                {/* Day-Wise Selector & Rotating Menu Board */}
                <section aria-labelledby="daywise-menu-heading" className="mb-14">
                    <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-darkcoral">
                                Today&apos;s Hot Meal &amp; Daily Rotation
                            </p>
                            <h2
                                id="daywise-menu-heading"
                                className="mt-1 text-xl font-bold text-charcoal sm:text-2xl lg:text-3xl"
                            >
                                Select Today&apos;s Hot Meal or an Upcoming Day
                            </h2>
                        </div>
                        <p className="text-xs text-forestgreen sm:text-sm">
                            Showing {activeDay.fullLabel}
                        </p>
                    </div>


                    {/* Horizontal Day Tabs */}
                    <div
                        role="tablist"
                        aria-label="Day-wise meal schedule including Today's Hot Meal"
                        className="mb-6 flex gap-2 overflow-x-auto pb-2"
                    >
                        {dayTabs.map((day) => {
                            const isSelected = day.offsetFromToday === activeDay.offsetFromToday;
                            return (
                                <button
                                    key={day.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isSelected}
                                    onClick={() => setSelectedOffset(day.offsetFromToday)}
                                    className={`shrink-0 cursor-pointer rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${isSelected
                                        ? 'border-darkcoral bg-darkcoral text-warmcream shadow-xs'
                                        : 'border-blushtint bg-white text-charcoal hover:border-darkcoral/40 hover:bg-blushtint/40'
                                        }`}
                                >
                                    <div>{day.shortLabel}</div>
                                    <div
                                        className={`mt-0.5 text-[11px] font-medium ${isSelected ? 'text-warmcream/85' : 'text-forestgreen'
                                            }`}
                                    >
                                        {day.isToday
                                            ? day.allTodayCutoffsPassed
                                                ? 'Cutoffs Passed'
                                                : 'Hot Meal Tab'
                                            : 'Open for Order'}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Day Card */}
                    <article
                        aria-labelledby="active-day-title"
                        className="rounded-2xl border border-blushtint bg-white p-5 shadow-md sm:p-7"
                    >
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-blushtint pb-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-sagegreen">
                                    {activeDay.isToday
                                        ? "Today's Hot Meal Schedule"
                                        : activeDay.isTomorrow
                                            ? 'Tomorrow’s Scheduled Menu'
                                            : 'Upcoming Rotating Menu'}
                                </p>
                                <h3
                                    id="active-day-title"
                                    className="mt-1 text-xl font-bold text-charcoal sm:text-2xl"
                                >
                                    {activeDay.fullLabel}
                                </h3>
                            </div>

                            {activeDay.isToday ? (
                                <span
                                    className={`rounded-full px-3.5 py-1 text-xs font-bold ${activeDay.allTodayCutoffsPassed
                                        ? 'bg-blushtint text-darkcoral'
                                        : 'bg-sagegreen/25 text-charcoal'
                                        }`}
                                >
                                    {activeDay.allTodayCutoffsPassed
                                        ? 'Today Cutoffs Passed (10 AM / 6 PM)'
                                        : "Today's Hot Meal"}
                                </span>
                            ) : (
                                <span className="rounded-full bg-sagegreen/25 px-3.5 py-1 text-xs font-bold text-charcoal">
                                    Accepting Orders
                                </span>
                            )}
                        </div>

                        {/* Cutoff Banner when viewing Today's Hot Meal tab */}
                        {activeDay.isToday && (
                            <div
                                role="status"
                                className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-blushtint bg-blushtint/65 p-4 text-sm text-charcoal sm:flex-row sm:items-center"
                            >
                                <div>
                                    <p className="font-bold text-darkcoral">
                                        {activeDay.allTodayCutoffsPassed
                                            ? "Today's 10:00 AM lunch & 6:00 PM dinner cutoffs have passed."
                                            : `Today's Hot Meal cutoffs: 10:00 AM (Lunch ${activeDay.lunchCutoffPassed ? '— Closed' : '— Open'
                                            }) • 6:00 PM (Dinner ${activeDay.dinnerCutoffPassed ? '— Closed' : '— Open'
                                            })`}
                                    </p>
                                    <p className="mt-0.5 text-xs text-charcoal/85 sm:text-sm">
                                        For live same-day kitchen updates, also see{' '}
                                        <Link
                                            href="/todays-menu-update"
                                            className="font-bold text-darkcoral underline"
                                        >
                                            Today&apos;s Hot Meal
                                        </Link>{' '}
                                        or switch to Tomorrow to start a subscription.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedOffset(1)}
                                    className="shrink-0 cursor-pointer rounded-full bg-darkcoral px-4 py-2 text-xs font-bold text-warmcream transition hover:bg-decorativecoral"
                                >
                                    View Tomorrow
                                </button>
                            </div>
                        )}
                        {/* Dietary Filter Pills */}
                        <div
                            role="group"
                            aria-label="Filter meals by dietary preference"
                            className="my-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-blushtint bg-white p-1.5 shadow-xs"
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
                        {/* Lunch & Dinner Slots for Selected Day */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <MealSlotBlock
                                slotTitle="Lunch Menu"
                                badgeText={
                                    activeDay.isToday
                                        ? 'Today • 10:00 AM Cutoff'
                                        : 'Daytime Rotation'
                                }
                                items={activeDay.lunchItems}
                                isPastDay={activeDay.lunchCutoffPassed}
                            />
                            <MealSlotBlock
                                slotTitle="Dinner Menu"
                                badgeText={
                                    activeDay.isToday
                                        ? 'Today • 6:00 PM Cutoff'
                                        : 'Evening Rotation'
                                }
                                items={activeDay.dinnerItems}
                                isPastDay={activeDay.dinnerCutoffPassed}
                            />
                        </div>

                        {/* Footer Action for Active Day */}
                        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-blushtint pt-4 sm:flex-row sm:items-center">
                            <p className="text-xs text-forestgreen sm:text-sm">
                                Includes daily ₹150 vegetarian option:{' '}
                                <strong className="text-charcoal">{activeDay.vegSpecial.name}</strong> (
                                {activeDay.vegSpecial.price})
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    openModalWithContext({
                                        plan:
                                            dietFilter === 'veg'
                                                ? 'Daily Homemade Veg Tiffin Plan'
                                                : 'Homemade Non-Veg Meal Subscription',
                                        startDate: activeDay.key,
                                        summary: `${activeDay.shortLabel} • Lunch: ${activeDay.lunchItems[0]?.name || activeDay.vegSpecial.name
                                            } | Dinner: ${activeDay.dinnerItems[0]?.name || activeDay.vegSpecial.name
                                            }`,
                                    })
                                }
                                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-darkcoral px-6 py-2.5 text-sm font-semibold text-warmcream shadow-xs transition hover:bg-decorativecoral"
                            >
                                Subscribe From {activeDay.shortLabel}
                            </button>
                        </div>
                    </article>
                </section>

                {/* Pricing Section */}
                <section aria-label="Meal subscription pricing" className="mb-14">
                    <PricingCard />
                </section>

                {/* Corporate, IT Parks & Chennai Delivery Areas */}
                <section
                    aria-labelledby="corporate-chennai-delivery-heading"
                    className="mb-14 rounded-2xl border border-blushtint bg-white p-5 shadow-md sm:p-8"
                >
                    <div className="mb-6 flex flex-col justify-between gap-3 border-b border-blushtint pb-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-darkcoral">
                                Corporate &amp; Local Delivery • ₹150 / Meal (Min. 20 Veg Meals)
                            </p>
                            <h2
                                id="corporate-chennai-delivery-heading"
                                className="mt-1 text-xl font-bold text-charcoal sm:text-2xl lg:text-3xl"
                            >
                                Companies, IT Parks &amp; Areas We Serve in Chennai
                            </h2>
                            <p className="mt-1 text-sm text-forestgreen">
                                Serving small and mid-sized companies, offices, clinics, and IT parks
                                (including TIDEL Park Taramani and TIDEL Park Pattabiram) across Chennai.
                            </p>
                        </div>


                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {CORPORATE_AND_CHENNAI_HUBS.map((hub) => (
                            <article
                                key={hub.name}
                                className="rounded-xl border border-blushtint bg-warmcream/60 p-4"
                            >
                                <span className="inline-block rounded-full bg-sagegreen/25 px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                                    {hub.zone}
                                </span>
                                <h3 className="mt-2 text-base font-bold text-charcoal">{hub.name}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-forestgreen sm:text-sm">
                                    {hub.note}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-6 rounded-xl border border-blushtint bg-warmcream/40 p-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                            Chennai Localities Covered
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-forestgreen sm:text-sm">
                            {CHENNAI_AREAS_LIST.join(', ')}.
                        </p>
                    </div>
                </section>

                {/* Terms, Delivery & Service Areas */}
                <section
                    aria-labelledby="terms-delivery-heading"
                    className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                    <article className="rounded-2xl border border-blushtint bg-blushtint/55 p-6 shadow-xs">
                        <p className="text-xs font-semibold uppercase tracking-widest text-darkcoral">
                            Direct Inquiries &amp; Support
                        </p>
                        <h2
                            id="terms-delivery-heading"
                            className="mt-1 text-xl font-bold text-charcoal"
                        >
                            Subscription Terms &amp; Delivery Policy
                        </h2>
                        <address className="mt-3 not-italic text-sm leading-relaxed text-charcoal sm:text-base">
                            Call{' '}
                            <a
                                href="tel:9600052742"
                                className="font-semibold text-darkcoral underline decoration-decorativecoral/60 hover:text-decorativecoral"
                            >
                                9600052742
                            </a>{' '}
                            for inquiries or submit your request via{' '}
                            <Link
                                href="/meal-subscription-order"
                                className="font-semibold text-darkcoral underline decoration-decorativecoral/60 hover:text-decorativecoral"
                            >
                                Meal Subscription Order Form
                            </Link>
                            .
                        </address>
                        <p className="mt-3 text-sm leading-relaxed text-forestgreen sm:text-base">
                            Delivery is free up to 5 km and per 2 parcels around the cloud kitchen. For
                            other locations across Chennai, delivery charges apply based on Porter app
                            rates.
                        </p>
                    </article>

                    <article className="rounded-2xl border border-blushtint bg-white p-6 shadow-xs">
                        <p className="text-xs font-semibold uppercase tracking-widest text-sagegreen">
                            Chennai Delivery Coverage
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-charcoal">
                            Areas We Serve in Chennai
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-forestgreen">
                            {CHENNAI_AREAS_LIST.join(', ')}.
                        </p>
                    </article>
                </section>

                <MealMenuTables />

                {/* Call to Action */}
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