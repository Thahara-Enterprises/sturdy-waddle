'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import Container from './container';

import CloudKitchenBanner from '../public/img/biriyanibanner.jpeg';
import CarrotHalwa from '../public/img/halwa/carrot-halwa.jpg';
import BadamHalwa from '../public/img/halwa/badam-halwa.jpg';
import BeetrootHalwa from '../public/img/halwa/beetroot-halwa.jpg';

const HERO_SLIDES = [
  {
    src: CarrotHalwa,
    alt: 'Freshly prepared Gajar Halwa in Assafa Delicacy kitchen',
    tag: 'Halwa Corner • ₹666 / kg',
    title: 'Warm, Homemade Halwas Crafted Fresh in Chennai',
    subtitle:
      'Gajar, Badam, Kaju, Pistachio, Bread, Beetroot & custom halwas for everyday cravings, gifting, and bulk orders.',
  },
  {
    src: BadamHalwa,
    alt: 'Rich homemade Badam Halwa prepared fresh to order',
    tag: 'Nut & Festive Specials',
    title: 'Rich Almond, Cashew & Pistachio Halwas',
    subtitle:
      'Prepared in small homemade batches with generous dry fruits and authentic homestyle warmth.',
  },
  {
    src: BeetrootHalwa,
    alt: 'Vibrant homemade Beetroot Halwa',
    tag: 'Custom & Bulk Orders',
    title: 'Customized to Your Sweetness & Event Needs',
    subtitle:
      'Order fresh batches for family gatherings, festive boxes, or bulk celebrations across Chennai.',
  },
  {
    src: CloudKitchenBanner,
    alt: 'Assafa Delicacy cloud kitchen specialty spread',
    tag: 'Assafa Delicacy • Mylapore',
    title: 'Comfort & Tradition in Every Spoonful',
    subtitle:
      'Direct phone and WhatsApp ordering with personal attention for individual and bulk halwa requests.',
  },
];

export default function HalwaHero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 450,
    autoplay: true,
    autoplaySpeed: 3800,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <section
      aria-label="Halwa Corner featured showcase"
      className="bg-warmcream pt-6 pb-4 sm:pt-8"
    >
      <Container>
        <div className="overflow-hidden rounded-3xl border border-blushtint bg-charcoal text-warmcream shadow-md">
          <Slider {...settings}>
            {HERO_SLIDES.map((slide) => (
              <div key={slide.title}>
                <div className="relative flex min-h-[340px] items-end sm:min-h-[420px]">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    placeholder="blur"
                    priority={slide.src === CarrotHalwa}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/20"
                  />

                  <div className="relative z-10 w-full max-w-3xl p-6 sm:p-10">
                    <span className="inline-block rounded-full bg-darkcoral px-3.5 py-1 text-xs font-bold tracking-wider text-warmcream uppercase">
                      {slide.tag}
                    </span>
                    <h2 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-warmcream sm:text-3xl lg:text-4xl">
                      {slide.title}
                    </h2>
                    <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-warmcream/90 sm:text-sm lg:text-base">
                      {slide.subtitle}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href="#halwa-catalog-heading"
                        className="inline-flex items-center justify-center rounded-full bg-darkcoral px-5 py-2.5 text-xs font-bold text-warmcream transition hover:bg-decorativecoral sm:text-sm"
                      >
                        Browse Halwa Menu
                      </a>
                      <a
                        href="tel:+919600052742"
                        className="inline-flex items-center justify-center rounded-full border border-warmcream/30 bg-warmcream/10 px-5 py-2.5 text-xs font-bold text-warmcream transition hover:bg-warmcream/20 sm:text-sm"
                      >
                        Call +91 96000 52742
                      </a>
                      <Link
                        href="/meal-subscription"
                        className="inline-flex items-center justify-center rounded-full bg-sagegreen/25 px-4 py-2.5 text-xs font-bold text-warmcream transition hover:bg-sagegreen/35 sm:text-sm"
                      >
                        Daily Meal Plans
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </section>
  );
}