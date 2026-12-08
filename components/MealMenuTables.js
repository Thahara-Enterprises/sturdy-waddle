import React from 'react';
import Link from 'next/link';

const NON_VEG_MENU = [
    {
        name: 'Boti Gravy & Rice Combo',
        slot: 'Lunch',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'Boti gravy, rasam, white rice',
    },
    {
        name: 'Mutton Liver & Paruppu Meal',
        slot: 'Lunch',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Plain paruppu, mutton liver curry, poriyal, rasam, white rice',
    },
    {
        name: 'Chicken Salna Lunch Box',
        slot: 'Lunch',
        price: '₹ 210',
        tag: 'Non-Veg',
        description: 'Chicken salna, poriyal, rasam, white rice',
    },
    {
        name: 'Mutton Afghani Pulao Set',
        slot: 'Lunch',
        price: '₹ 250',
        tag: 'Non-Veg',
        description: 'Mutton afghani pulao, dates tamarind chutney, mint chutney, cucumber curd',
    },
    {
        name: 'Crab Gravy & Soup Meal',
        slot: 'Lunch',
        price: '₹ 260',
        tag: 'Seafood',
        description: 'Crab gravy, crab soup, poriyal, white rice',
    },
    {
        name: 'Bahara Rice & Salna Combo',
        slot: 'Lunch',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'Bahara rice, chicken salna, dalcha',
    },
    {
        name: 'Beef Chukka Meals',
        slot: 'Lunch',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'Beef chukka, paruppu, rasam, white rice',
    },
    {
        name: 'Thala Kari Salna Combo',
        slot: 'Lunch',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Thala kari salna, poriyal, white rice',
    },
    {
        name: 'Prawn Cheppang Kelangu Meal',
        slot: 'Lunch',
        price: '₹ 240',
        tag: 'Seafood',
        description: 'Prawn cheppang kelangu, prawn kootu, rasam, white rice',
    },
    {
        name: 'Chicken Mandi Plate',
        slot: 'Lunch',
        price: '₹ 250',
        tag: 'Non-Veg',
        description: 'Chicken mandi, veg gravy',
    },
    {
        name: 'Pepper Chicken & Sambar Meal',
        slot: 'Lunch',
        price: '₹ 210',
        tag: 'Non-Veg',
        description: 'Sambar, pepper chicken, poriyal, rasam, white rice',
    },
    {
        name: 'Ghee Rice & Tikka Masala',
        slot: 'Lunch',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Ghee rice and chicken tikka masala',
    },
    {
        name: 'Nethili Meen Lunch Combo',
        slot: 'Lunch',
        price: '₹ 220',
        tag: 'Seafood',
        description: 'Nethili meen gravy, nethili meen fry, poriyal, rasam, white rice',
    },
    {
        name: 'Mutton Gravy & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Slow-simmered mutton gravy served with soft ghee phulkas',
    },
    {
        name: 'Chicken Gravy & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 200',
        tag: 'Non-Veg',
        description: 'Homestyle chicken gravy with warm ghee phulkas',
    },
    {
        name: 'Fish Gravy & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 210',
        tag: 'Seafood',
        description: 'Tangy coastal fish curry paired with ghee phulkas',
    },
    {
        name: 'Prawn Mushroom Capsicum Semi Gravy',
        slot: 'Dinner',
        price: '₹ 240',
        tag: 'Seafood',
        description: 'Prawn mushroom capsicum semi gravy with ghee phulka',
    },
    {
        name: 'Mutton Keema Dal & Phulka',
        slot: 'Dinner',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'Mutton keema dal with ghee phulka',
    },
    {
        name: 'Pepper Chicken & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 210',
        tag: 'Non-Veg',
        description: 'Crushed black pepper chicken with ghee phulka',
    },
    {
        name: 'Afghani Chicken & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Creamy afghani chicken with ghee phulka',
    },
    {
        name: 'Mapillai Pangan & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'South Indian mapillai pangan with ghee phulka',
    },
    {
        name: 'Hariyali Chicken & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 220',
        tag: 'Non-Veg',
        description: 'Herb & mint marinated chicken with ghee phulka',
    },
    {
        name: 'Butter Chicken & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Velvety tomato-butter chicken gravy with ghee phulka',
    },
    {
        name: 'Chicken Tikka Masala & Phulka',
        slot: 'Dinner',
        price: '₹ 230',
        tag: 'Non-Veg',
        description: 'Char-spiced chicken tikka masala with ghee phulka',
    },
    {
        name: 'Murthabak & Mayonnaise',
        slot: 'Dinner',
        price: '₹ 190',
        tag: 'Non-Veg',
        description: 'Chicken murthabak / mutton murthabak served with mayonnaise',
    },
    {
        name: 'Aatukkal Paya & Ghee Phulka',
        slot: 'Dinner',
        price: '₹ 240',
        tag: 'Non-Veg',
        description: 'Traditional aatukkal paya soup-gravy with ghee phulka',
    },
    {
        name: 'Mutton Malai Kofta & Phulka',
        slot: 'Dinner',
        price: '₹ 240',
        tag: 'Non-Veg',
        description: 'Mutton malai kofta in rich gravy with ghee phulka',
    },
];

const VEG_MENU = [
    {
        name: 'Classic South Indian Veg Thali',
        slot: 'Veg • ₹140',
        price: '₹ 140',
        description: 'Sambar, kara kulambu, kootu, poriyal, rasam, curd & white rice',
    },
    {
        name: 'Dal Makhani & 3 Ghee Phulkas',
        slot: 'Veg • ₹145',
        price: '₹ 145',
        description: 'Creamy black lentil dal with 3 warm ghee phulkas & pickle',
    },
    {
        name: 'Paneer Bhurji & 3 Chapathi Combo',
        slot: 'Veg • ₹150',
        price: '₹ 150',
        description: 'Spiced scrambled paneer bhurji, 3 homestyle chapathis & salad',
    },
    {
        name: 'Mushroom Masala & Lemon Rice Bowl',
        slot: 'Veg • ₹150',
        price: '₹ 150',
        description: 'Homestyle button mushroom masala served with zesty lemon rice',
    },
    {
        name: 'Chana Masala & Jeera Pulao',
        slot: 'Veg • ₹135',
        price: '₹ 135',
        description: 'Punjabi-style spiced chickpea curry with fragrant jeera rice',
    },
    {
        name: 'Veg Kurma & Parotta / Phulka Set',
        slot: 'Veg • ₹140',
        price: '₹ 140',
        description: 'Mixed vegetable coconut kurma with 2 phulkas or 1 flaky parotta',
    },
];

export default function MealMenuTables() {
    return (
        <section
            aria-labelledby="full-menu-tables-heading"
            className="bg-warmcream pt-10 pb-4 sm:pt-14"
        >
            <div className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
                <header className="flex flex-col justify-between gap-4 rounded-3xl border border-blushtint bg-white p-6 shadow-xs sm:p-8 lg:flex-row lg:items-end">
                    <div>
                        <p className="text-xs font-bold tracking-widest text-darkcoral uppercase">
                            Rotating Homemade Menu • Chennai
                        </p>
                        <h2
                            id="full-menu-tables-heading"
                            className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl"
                        >
                            Complete Non-Veg &amp; Veg Meal Lineup
                        </h2>
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-forestgreen sm:text-sm">
                            Freshly prepared lunch, dinner, and budget-friendly vegetarian
                            meals. Same-day cutoffs are 10:00 AM for lunch and 6:00 PM for
                            dinner.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <Link
                            href="/todays-menu-update"
                            className="inline-flex items-center justify-center rounded-full border border-darkcoral/30 bg-warmcream px-4 py-2 text-xs font-bold text-charcoal transition hover:bg-blushtint sm:text-sm"
                        >
                            Today&apos;s Hot Meal
                        </Link>
                        <Link
                            href="/meal-subscription"
                            className="inline-flex items-center justify-center rounded-full bg-darkcoral px-5 py-2 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                        >
                            Start Subscription
                        </Link>
                    </div>
                </header>

                {/* Non-Veg & Seafood Menu Table */}
                <section
                    aria-labelledby="non-veg-table-heading"
                    className="overflow-hidden rounded-3xl border border-blushtint bg-white shadow-sm"
                >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blushtint bg-blushtint/45 px-6 py-4">
                        <div>
                            <h3
                                id="non-veg-table-heading"
                                className="text-lg font-bold text-charcoal sm:text-xl"
                            >
                                Non-Veg &amp; Seafood Menu (Lunch &amp; Dinner)
                            </h3>
                            <p className="text-xs text-forestgreen">
                                {NON_VEG_MENU.length} rotating homestyle combinations
                            </p>
                        </div>
                        <span className="rounded-full bg-darkcoral px-3.5 py-1 text-xs font-bold text-warmcream">
                            ₹190 – ₹260
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-blushtint bg-warmcream/70 text-xs font-bold tracking-wider text-charcoal uppercase">
                                    <th scope="col" className="px-6 py-3.5">
                                        Meal / Combo
                                    </th>
                                    <th scope="col" className="px-4 py-3.5">
                                        Time
                                    </th>
                                    <th scope="col" className="px-4 py-3.5">
                                        Type
                                    </th>
                                    <th scope="col" className="px-6 py-3.5">
                                        What&apos;s Included
                                    </th>
                                    <th scope="col" className="px-6 py-3.5 text-right">
                                        Price
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blushtint/70">
                                {NON_VEG_MENU.map((item) => (
                                    <tr
                                        key={`${item.slot}-${item.name}`}
                                        className="transition hover:bg-warmcream/55"
                                    >
                                        <th
                                            scope="row"
                                            className="px-6 py-4 font-bold text-charcoal"
                                        >
                                            {item.name}
                                        </th>
                                        <td className="whitespace-nowrap px-4 py-4 text-xs font-semibold text-forestgreen sm:text-sm">
                                            {item.slot}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4">
                                            <span className="inline-block rounded-full bg-blushtint px-3 py-0.5 text-xs font-bold text-darkcoral">
                                                {item.tag}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-xs leading-relaxed text-forestgreen sm:text-sm">
                                            {item.description}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-right font-extrabold text-charcoal">
                                            {item.price}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Veg & Under ₹150 Menu Table */}
                <section
                    aria-labelledby="veg-table-heading"
                    className="overflow-hidden rounded-3xl border border-sagegreen/40 bg-white shadow-sm"
                >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sagegreen/30 bg-sagegreen/20 px-6 py-4">
                        <div>
                            <h3
                                id="veg-table-heading"
                                className="text-lg font-bold text-charcoal sm:text-xl"
                            >
                                Vegetarian &amp; Under ₹150 Menu
                            </h3>
                            <p className="text-xs text-forestgreen">
                                {VEG_MENU.length} wholesome everyday vegetarian meals
                            </p>
                        </div>
                        <span className="rounded-full bg-charcoal px-3.5 py-1 text-xs font-bold text-warmcream">
                            ₹135 – ₹150
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-sagegreen/30 bg-warmcream/70 text-xs font-bold tracking-wider text-charcoal uppercase">
                                    <th scope="col" className="px-6 py-3.5">
                                        Meal / Combo
                                    </th>
                                    <th scope="col" className="px-4 py-3.5">
                                        Category
                                    </th>
                                    <th scope="col" className="px-6 py-3.5">
                                        What&apos;s Included
                                    </th>
                                    <th scope="col" className="px-6 py-3.5 text-right">
                                        Price
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blushtint/70">
                                {VEG_MENU.map((item) => (
                                    <tr
                                        key={item.name}
                                        className="transition hover:bg-warmcream/55"
                                    >
                                        <th
                                            scope="row"
                                            className="px-6 py-4 font-bold text-charcoal"
                                        >
                                            {item.name}
                                        </th>
                                        <td className="whitespace-nowrap px-4 py-4">
                                            <span className="inline-block rounded-full bg-sagegreen/25 px-3 py-0.5 text-xs font-bold text-charcoal">
                                                {item.slot}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-xs leading-relaxed text-forestgreen sm:text-sm">
                                            {item.description}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-right font-extrabold text-charcoal">
                                            {item.price}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </section>
    );
}