'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Container from './container';

import CarrotHalwa from '../public/img/halwa/carrot-halwa.jpg';
import BeetrootHalwa from '../public/img/halwa/beetroot-halwa.jpg';
import BreadHalwa from '../public/img/halwa/bread-halwa.jpg';
import AnyHalwa from '../public/img/halwa/any-halwa.jpg';
import CashewNut from '../public/img/halwa/Cashew-Nut-Halwa.jpg';
import BadamHalwa from '../public/img/halwa/badam-halwa.jpg';
import PistachioHalwa from '../public/img/halwa/pistachio-halwa.jpg';
import CoconutHalwa from '../public/img/halwa/coconut-halwa.jpg';
import Semolina from '../public/img/halwa/semolina-kesari-halwa.jpg';

const WHATSAPP_NUMBER = '919600052742';
const CALL_NUMBER = '+919600052742';

const HALWA_ITEMS = [
  {
    title: 'Gajar Halwa (Carrot Halwa)',
    category: 'classic',
    badge: 'Classic Favorite',
    image: CarrotHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Slow-cooked grated carrots with ghee, milk & aromatics',
  },
  {
    title: 'Suji Halwa (Semolina Halwa)',
    category: 'classic',
    badge: 'Homestyle',
    image: Semolina,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Roasted semolina halwa with warm ghee & classic finish',
  },
  {
    title: 'Badam Halwa (Almond Halwa)',
    category: 'nut',
    badge: 'Rich & Nutty',
    image: BadamHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Smooth almond halwa prepared fresh for gifting & events',
  },
  {
    title: 'Kaju Halwa (Cashew Nut Halwa)',
    category: 'nut',
    badge: 'Rich & Nutty',
    image: CashewNut,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Velvety cashew halwa great for celebrations & bulk orders',
  },
  {
    title: 'Pistachio Halwa',
    category: 'nut',
    badge: 'Festive Pick',
    image: PistachioHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Fragrant pistachio halwa crafted in small homemade batches',
  },
  {
    title: 'Coconut Halwa',
    category: 'classic',
    badge: 'Coastal & Sweet',
    image: CoconutHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Freshly grated coconut halwa with rich homestyle texture',
  },
  {
    title: 'Bread Halwa',
    category: 'classic',
    badge: 'Comfort Sweet',
    image: BreadHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Traditional bread halwa ideal for dinners, parties & cravings',
  },
  {
    title: 'Beetroot Halwa',
    category: 'classic',
    badge: 'Vibrant & Fresh',
    image: BeetrootHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Naturally vibrant beetroot halwa cooked fresh to order',
  },
  {
    title: 'Any Halwa Based on Your Preferences',
    category: 'custom',
    badge: 'Custom & Bulk',
    image: AnyHalwa,
    price: '₹ 666',
    unit: '/ kg',
    note: 'Tell us your preferred halwa style, sweetness or bulk quantity',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All Halwas (9)' },
  { id: 'classic', label: 'Classic & Homestyle' },
  { id: 'nut', label: 'Nut & Rich' },
  { id: 'custom', label: 'Custom Preferences' },
];

export default function Halwa() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return HALWA_ITEMS;
    return HALWA_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      aria-labelledby="halwa-catalog-heading"
      className="bg-warmcream py-10 sm:py-14"
    >
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blushtint bg-white p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-darkcoral uppercase">
              Freshly Made to Order • Chennai
            </p>
            <h2
              id="halwa-catalog-heading"
              className="mt-1 text-xl font-bold tracking-tight text-charcoal sm:text-2xl lg:text-3xl"
            >
              Homemade Halwa Menu
            </h2>
            <p className="mt-1 text-xs text-forestgreen sm:text-sm">
              All varieties at <strong className="text-charcoal">₹666 / kg</strong>.
              Order for home, gifting, or bulk/party requirements.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter halwa varieties"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${selected
                      ? 'bg-darkcoral text-warmcream shadow-2xs'
                      : 'border border-blushtint bg-warmcream text-charcoal hover:bg-blushtint/60'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => {
            const waText = encodeURIComponent(
              `Hi Assafa Delicacy, I would like to order ${item.title} (${item.price}${item.unit}).`
            );
            const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

            return (
              <article
                key={item.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-blushtint bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-warmcream">
                    <Image
                      src={item.image}
                      alt={item.title}
                      placeholder="blur"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-bold tracking-wide text-warmcream backdrop-blur-2xs">
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base leading-snug font-bold text-charcoal sm:text-lg">
                        {item.title}
                      </h3>
                      <div className="shrink-0 rounded-xl bg-blushtint px-3 py-1 text-right">
                        <span className="text-sm font-extrabold text-darkcoral sm:text-base">
                          {item.price}
                        </span>
                        <span className="text-[11px] font-semibold text-charcoal/80">
                          {item.unit}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-forestgreen sm:text-sm">
                      {item.note}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 border-t border-blushtint bg-warmcream/55 px-5 py-3.5">
                  <a
                    href={`tel:${CALL_NUMBER}`}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-darkcoral px-4 py-2.5 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                  >
                    Call to Order
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-full border border-sagegreen/50 bg-sagegreen/20 px-4 py-2.5 text-xs font-bold text-charcoal transition hover:bg-sagegreen/35 sm:text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}