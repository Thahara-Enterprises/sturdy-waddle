import React from 'react';
import Image from 'next/image';
import Banquet from '../../public/img/party-hall.jpg';
import PartyOrderForm from '../../components/PartyOrderForm';
import Footer from '../../components/footer';

export const metadata = {
    title: 'Party Orders | Assafa Delicacy - Homemade Catering in Chennai',
    description:
        'Worried about party order arrangements? Homemade biriyanis, gravies, halwas, and bulk catering delivered across Chennai by Assafa Delicacy.',
    alternates: {
        canonical: 'https://www.assafadelicacy.com/party-order',
    },
};

export default function BulkOrdersPage() {
    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main>
                {/* Hero Banner */}
                <section
                    aria-labelledby="party-hero-heading"
                    className="relative overflow-hidden bg-charcoal text-warmcream"
                >
                    <Image
                        src={Banquet}
                        alt="Banquet hall setup and party catering preparation by Assafa Delicacy"
                        priority
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-b from-charcoal/70 via-charcoal/65 to-charcoal/90"
                    />

                    <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
                        <p className="inline-block rounded-full bg-blushtint/15 px-4 py-1 text-xs font-bold tracking-widest text-decorativecoral uppercase">
                            Party &amp; Bulk Catering • Chennai
                        </p>
                        <h1
                            id="party-hero-heading"
                            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-warmcream sm:text-4xl lg:text-5xl"
                        >
                            Party Orders Undertaken
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-warmcream/90 sm:text-base lg:text-lg">
                            Love-filled homemade dishes from Assafa Cloud Kitchen to your
                            guests&apos; table. Submit your event details below and get a
                            callback from our team.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <a
                                href="#party-inquiry-form"
                                className="inline-flex items-center justify-center rounded-full bg-darkcoral px-6 py-3 text-sm font-bold text-warmcream shadow-sm transition hover:bg-decorativecoral"
                            >
                                Request Callback
                            </a>
                            <a
                                href="tel:+919600052742"
                                className="inline-flex items-center justify-center rounded-full border border-warmcream/30 bg-warmcream/10 px-6 py-3 text-sm font-bold text-warmcream transition hover:bg-warmcream/20"
                            >
                                Call +91 96000 52742
                            </a>
                        </div>
                    </div>
                </section>

                {/* Form + Event Highlights */}
                <section
                    aria-labelledby="party-form-heading"
                    className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
                >
                    <PartyOrderForm />
                </section>
            </main>

            <Footer />
        </div>
    );
}