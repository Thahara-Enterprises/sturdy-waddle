import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeroActions from '../components/HeroActions';
import Form from '../components/form';
import Footer from '../components/footer';
import Testimonials from '../components/testimonials';
import Cta from '../components/cta';
import Faq from '../components/faq';
import Pricing from '../components/pricing';
import Bene from '../components/Bene';
import SignatureDish from '../components/signaturedish';
import CutoffMenuBanner from '../components/CutoffMenuBanner';
import { getMenu } from '../lib/getMenu';
import AreasWeServeSection from '../components/AreasWeServe';

export const dynamic = 'force-dynamic';

export const metadata = {
    title:
        'Freshly made Homemade food with Home delivery services in Chennai | Assafa Delicacy',
    description:
        "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
    metadataBase: new URL('https://www.assafadelicacy.com'),
    manifest: 'https://www.assafadelicacy.com/manifest.json',
    verification: {
        google: '2dbXrKrxCBjzz1bLwaw_6nd4YEhhviwPLiGq6fLXPoU',
        yandex: '1a59e5a3d5ee0eeb',
        yahoo: 'yahoo',
        other: {
            me: ['assafadelicacy@gmail.com', 'https://www.assafadelicacy.com'],
        },
    },
    alternates: {
        canonical: 'https://www.assafadelicacy.com',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        title:
            'Freshly made Homemade food with Home delivery services in Chennai | Assafa Delicacy',
        description:
            "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
        url: 'https://www.assafadelicacy.com',
        siteName: 'Assafa Delicacy',
        images: [
            {
                url: 'https://www.assafadelicacy.com/icon-192x192.png',
                width: 192,
                height: 192,
            },
            {
                url: 'https://www.assafadelicacy.com/icons/icon-512x512.png',
                width: 512,
                height: 512,
                alt: 'homefood',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Assafa Delicacy Homefood',
        description:
            "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
        images: 'https://www.assafadelicacy.com/icons/favicon-32x32.png',
    },
    icons: {
        icon: 'https://www.assafadelicacy.com/icons/favicon-32x32.png',
        shortcut: 'https://www.assafadelicacy.com/icons/icon-96x96.png',
        apple: 'https://www.assafadelicacy.com/icons/icon-192x192.png',
        other: {
            rel: 'apple-touch-icon-precomposed',
            url: 'https://www.assafadelicacy.com/icons/icon-152x152.png',
        },
    },
    category: 'FoodEstablishment',
};

// Shared class strings (not a component)
const headFont = 'font-[family-name:var(--font-fraunces),Georgia,serif]';
const wrapCls =
    'mx-auto flex w-full max-w-3xl flex-col items-center px-5 pt-14 text-center sm:px-8';
const preCls =
    'text-sm font-bold tracking-wider text-darkcoral uppercase sm:text-base';
const h2Cls = `${headFont} mt-3 text-2xl leading-tight font-semibold tracking-tight text-balance text-charcoal sm:text-3xl lg:text-4xl`;
const bodyCls = 'mt-4 text-base leading-relaxed text-charcoal sm:text-lg';

const audiences = [
    'Working couples',
    'Senior citizens',
    'Bachelors',
    'Marriage orders',
];

export default async function Home() {
    const { date, lunch, lunchPrice, dinner, dinnerPrice } = await getMenu();

    return (
        <div className="bg-warmcream text-charcoal">
            <main>
                {/* ───────────── Hero ───────────── */}
                <section id="home" aria-labelledby="hero-heading">
                    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
                        {/* Text column */}
                        <div className="lg:col-span-7">
                            <h1
                                id="hero-heading"
                                className={`${headFont} text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl`}
                            >
                                Freshly made homemade food, delivered to your home
                            </h1>

                            <p className="mt-4 text-lg font-medium text-darkcoral sm:text-xl">
                                Culinary Engineering, Digitally Delicious
                            </p>

                            <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">
                                Assafa Delicacy is an online homemade food cloud kitchen in
                                Mylapore, Chennai. Delicious, tasty meals made for:
                            </p>

                            <ul
                                className="mt-4 flex flex-wrap gap-2"
                                aria-label="Who we cook for"
                            >
                                {audiences.map((item) => (
                                    <li
                                        key={item}
                                        className="rounded-full border border-decorativecoral/60 bg-blushtint px-4 py-1.5 text-sm font-medium"
                                    >
                                        {item}
                                    </li>
                                ))}
                                <li className="rounded-full border border-sagegreen bg-white px-4 py-1.5 text-sm font-medium">
                                    and our foodie family
                                </li>
                            </ul>

                            {/* Client component: MUI icons */}
                            <HeroActions />

                            <p className="mt-5 text-sm">
                                Free delivery within 5 km of Mylapore. Delivery across Chennai
                                on bulk and party orders.
                            </p>
                        </div>

                        {/* Image column: arch frame */}
                        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
                            <div
                                className="absolute -right-3 -bottom-3 h-full w-full rounded-t-full bg-blushtint"
                                aria-hidden="true"
                            />
                            <div className="relative aspect-4/5 w-full overflow-hidden rounded-t-full bg-blushtint">
                                <Image
                                    src="/img/cloud-kitchen.png" // TODO: your best photo of a packed meal / thali
                                    alt="Freshly cooked homemade meal packed for delivery by Assafa Delicacy, Mylapore, Chennai"
                                    width={200}
                                    height={100}
                                    priority
                                    className="object-cover w-60 h-40 mx-auto mt-40"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ───────────── Signature dishes ───────────── */}
                <section aria-labelledby="signature-heading" className="pb-10">
                    <div className={wrapCls}>
                        <div className={preCls}>Our Signature Dish</div>
                        <h2 id="signature-heading" className={h2Cls}>
                            Assafa Delicacy&apos;s Top Reviewed dishes.
                        </h2>
                    </div>
                    <SignatureDish />
                </section>

                {/* ───────────── Today's menu ───────────── */}
                <CutoffMenuBanner />

                {/* ───────────── Benefits ───────────── */}
                <section
                    aria-labelledby="benefits-heading"
                    className="bg-warmcream py-12 sm:py-16"
                >
                    <div className="mx-auto mb-8 max-w-4xl px-4 text-center sm:px-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                            Assafa Cloud Kitchen Benefits
                        </p>
                        <h2
                            id="benefits-heading"
                            className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl"
                        >
                            What Makes Assafa Delicacy Stand Out?
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forestgreen sm:text-base">
                            Freshly prepared homemade meals from Mylapore loved by families, bachelors,
                            and seniors across Chennai. Passionate about home cooking? Join our kitchen
                            network using the{' '}
                            <a
                                href="#become-a-partner"
                                className="font-semibold text-darkcoral underline decoration-decorativecoral/60 underline-offset-4 hover:text-decorativecoral"
                            >
                                Become a Partner
                            </a>{' '}
                            form below.
                        </p>
                    </div>

                    <Bene />
                </section>

                {/* ───────────── Pricing (hero CTA targets #plans) ───────────── */}
                <section
                    id="plans"
                    aria-labelledby="plans-heading"
                    className="scroll-mt-20 bg-blushtint pb-10"
                >
                    <div className={wrapCls}>
                        <div className={preCls}>Meal Plan Subscription Pricing</div>
                        <h2 id="plans-heading" className={h2Cls}>
                            Prices That Delight, Every Bite
                        </h2>
                        <p className={bodyCls}>
                            Delivery is free upto 5 km and per 2 parcels around the Cloud
                            Kitchen. For the rest of the locations, charges applies and it
                            varies according to porter app prices.
                        </p>
                    </div>
                    <Pricing />
                </section>

                {/* ───────────── Areas we serve ───────────── */}
                <AreasWeServeSection />

                {/* ───────────── Become a partner ───────────── */}
                <section
                    id="partner"
                    aria-labelledby="partner-heading"
                    className="bg-blushtint pb-10"
                >
                    <div className={wrapCls}>
                        <div className={preCls}>Become a Partner</div>
                        <h2 id="partner-heading" className={h2Cls}>
                            A form to fullfil your passion and dreams
                        </h2>
                        <p className={bodyCls}>
                            Are you a great cook? want to be a partner with us? Submit your
                            Details here.
                        </p>
                    </div>
                    <Form id="requestquote" />
                </section>

                {/* ───────────── Halwa corner ───────────── */}
                {/* ───────────── Halwa corner ───────────── */}
                <section
                    aria-labelledby="halwa-heading"
                    className="mx-auto my-14 max-w-5xl rounded-3xl border border-blushtint/20 bg-charcoal px-5 py-10 text-center text-warmcream shadow-md sm:px-8 sm:py-14"
                >
                    <div className="mx-auto max-w-3xl">
                        <p className="inline-flex items-center rounded-full bg-blushtint/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-decorativecoral">
                            Halwa Corner • Fresh Homemade Sweets
                        </p>

                        <h2
                            id="halwa-heading"
                            className={`${headFont} mt-4 text-2xl font-semibold leading-tight tracking-tight text-balance text-warmcream sm:text-3xl lg:text-4xl`}
                        >
                            A bite of halwa is a taste of comfort and tradition.
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed font-normal text-warmcream/90 sm:text-base lg:text-lg">
                            A special treat for halwa lovers—freshly prepared homemade halwas
                            customizable to your taste, with bulk and festive orders available across
                            Chennai.
                        </p>

                        {/* Variety Pills */}
                        <ul
                            aria-label="Available halwa varieties"
                            className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm"
                        >
                            {['Beetroot Halwa', 'Bread Halwa', 'Carrot Halwa', 'Pumpkin Halwa', 'Bulk & Custom Orders'].map(
                                (variety) => (
                                    <li
                                        key={variety}
                                        className="rounded-full border border-warmcream/15 bg-warmcream/10 px-3.5 py-1.5 text-warmcream"
                                    >
                                        {variety}
                                    </li>
                                )
                            )}
                        </ul>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                            <Link
                                href="/halwa-corner"
                                className="inline-flex w-full items-center justify-center rounded-full bg-darkcoral px-7 py-3 text-sm font-semibold text-warmcream shadow-xs transition-colors hover:bg-decorativecoral sm:w-auto sm:text-base"
                            >
                                Visit Halwa Corner
                            </Link>
                            <Link
                                href="/party-order"
                                className="inline-flex w-full items-center justify-center rounded-full border border-warmcream/25 bg-transparent px-6 py-3 text-sm font-semibold text-warmcream transition-colors hover:border-warmcream/50 hover:bg-warmcream/10 sm:w-auto sm:text-base"
                            >
                                Bulk &amp; Party Orders
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ───────────── Testimonials ───────────── */}
                <section
                    aria-labelledby="testimonials-heading"
                    className="bg-warmcream py-12 sm:py-16"
                >
                    <div className="mx-auto mb-8 max-w-4xl px-4 text-center sm:px-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                            Testimonials • Loved Across Chennai
                        </p>
                        <h2
                            id="testimonials-heading"
                            className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl"
                        >
                            Here&apos;s What Our Customers Said
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forestgreen sm:text-base">
                            Real feedback from regulars in Mylapore, Mandaveli, Indira Nagar, and
                            Royapettah enjoying fresh homemade gravies, mandi, and biriyanis.
                        </p>
                    </div>

                    <Testimonials />
                </section>

                {/* ───────────── FAQ ───────────── */}
                <section
                    aria-labelledby="faq-heading"
                    className="bg-blushtint py-12 sm:py-16"
                >
                    <div className="mx-auto mb-8 max-w-4xl px-4 text-center sm:px-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-darkcoral">
                            FAQ • Quick Answers
                        </p>
                        <h2
                            id="faq-heading"
                            className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl lg:text-4xl"
                        >
                            Frequently Asked Questions
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forestgreen sm:text-base">
                            Everything you need to know about our Mylapore homemade kitchen, order
                            cutoffs, delivery zones, and subscription plans.
                        </p>
                    </div>

                    <Faq />
                </section>

                <Cta />
            </main>

            <Footer />
        </div>
    );
}