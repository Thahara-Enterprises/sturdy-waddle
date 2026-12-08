import React from 'react';
import HalwaHero from '../../components/halwa_hero';
import Halwa from '../../components/halwa';
import SectionTitle from '../../components/sectionTitle';
import Cta from '../../components/cta';
import Footer from '../../components/footer';

export const metadata = {
    title: 'Halwa Corner | Assafa Delicacy - Homemade Sweets in Chennai',
    description:
        'Fresh homemade halwas at ₹666/kg in Chennai — Gajar, Badam, Kaju, Pistachio, Bread, Beetroot, Coconut, Suji & custom/bulk orders.',
    alternates: {
        canonical: 'https://www.assafadelicacy.com/halwa-corner',
    },
};

export default function HalwaCornerPage() {
    return (
        <div className="min-h-screen bg-warmcream text-charcoal">
            <main className="bg-warmcream text-charcoal">
                <HalwaHero />

                <div className="pt-8">
                    <SectionTitle
                        pretitle="Halwa Corner • Comfort & Tradition"
                        title="A bite of halwa is a taste of comfort and tradition."
                    >
                        Freshly made homemade halwas customizable to your taste—including
                        beetroot, bread, carrot, dry-fruit varieties, and bulk or festive
                        orders across Chennai.
                    </SectionTitle>
                </div>

                <Halwa />

                <Cta />
            </main>

            <Footer />
        </div>
    );
}