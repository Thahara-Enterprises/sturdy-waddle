'use client';

import React from 'react';
import Container from './container';
import Image from 'next/image';
import Slider from 'react-slick';

import Bachelors from '../public/img/icons/bachelors.png';
import CookingPot from '../public/img/icons/cookingpot.png';
import Customisation from '../public/img/icons/customisation.png';
import Family from '../public/img/icons/family.png';
import FreshFood from '../public/img/icons/freshfood.png';
import Pregnancy from '../public/img/icons/pregnancy.png';
import SeniorCitizen from '../public/img/icons/seniorcitizen.png';
import KetoFriendly2 from '../public/img/icons/keto-friendly2.png';

const BENEFITS = [
  {
    title: 'Keto Friendly',
    badge: 'Low-Carb • 70% Dinner',
    accent: 'coral',
    desc: 'Balanced low-carb options designed to support weight management. Roughly 70% of our dinner rotation is keto-friendly across weekly and monthly plans.',
    image: KetoFriendly2,
  },
  {
    title: 'Fresh Homemade Quality',
    badge: 'Zero Preservatives',
    accent: 'sage',
    desc: 'Cooked fresh daily in small batches with authentic South Indian, North Indian, and Middle Eastern flavors—never mass-produced.',
    image: FreshFood,
  },
  {
    title: 'Authentic Flavors',
    badge: 'Mylapore Kitchen',
    accent: 'coral',
    desc: 'Rich gravies, biriyanis, mandis, and traditional accompaniments crafted with freshly ground spices and homestyle care.',
    image: CookingPot,
  },
  {
    title: 'Customization',
    badge: 'Tailored to Taste',
    accent: 'sage',
    desc: 'Prefer milder spice, specific portions, or tailored meal preferences? Share your requirements with our weekly or monthly subscription plans.',
    image: Customisation,
  },
  {
    title: 'Pregnancy Friendly Diets',
    badge: 'Wholesome & Gentle',
    accent: 'coral',
    desc: 'Nourishing, freshly cooked meals prepared without heavy artificial additives—ideal for expectant mothers seeking comforting daily food.',
    image: Pregnancy,
  },
  {
    title: 'Family Friendly Options',
    badge: 'Everyday Comfort',
    accent: 'sage',
    desc: 'Hearty veg and non-veg meals suited for households that want reliable homemade quality without spending hours in the kitchen.',
    image: Family,
  },
  {
    title: 'We Care for Senior Citizens',
    badge: 'Soft & Balanced',
    accent: 'coral',
    desc: 'Thoughtfully prepared home meals with comforting textures and balanced flavors for elderly parents and seniors in Chennai.',
    image: SeniorCitizen,
  },
  {
    title: 'Bachelor Friendly Food',
    badge: 'Daily & Monthly',
    accent: 'sage',
    desc: 'Skip repetitive takeout and enjoy warm, filling home-style meals whether you stay in a PG, studio, or shared apartment.',
    image: Bachelors,
  },
];

export default function Bene() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 450,
    autoplay: true,
    autoplaySpeed: 3200,
    pauseOnHover: true,
    pauseOnFocus: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3200,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3200,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3200,
          dots: true,
        },
      },
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3200,
          dots: true,
        },
      }
    ],
  };

  return (
    <Container>
      <div className="benefit-slider pb-6">
        <Slider {...settings}>
          {BENEFITS.map((item) => {
            const isSage = item.accent === 'sage';
            return (
              <div key={item.title} className="h-full px-2 py-2">
                <article
                  className={`flex h-full min-h-72.5 flex-col items-center rounded-2xl border p-5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${isSage
                    ? 'border-sagegreen/35 bg-white'
                    : 'border-blushtint bg-blushtint/45'
                    }`}
                >
                  {/* Icon Badge */}
                  <div
                    className={`mb-3.5 flex h-20 w-20 items-center justify-center rounded-full border p-3 shadow-2xs ${isSage
                      ? 'border-sagegreen/30 bg-sagegreen/15'
                      : 'border-decorativecoral/25 bg-warmcream'
                      }`}
                  >
                    <Image
                      src={item.image}
                      width={52}
                      height={52}
                      alt={item.title}
                      placeholder="blur"
                      className="h-12 w-12 object-contain"
                    />
                  </div>

                  {/* Pill Tag */}
                  <span
                    className={`mb-2 inline-block rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide ${isSage
                      ? 'bg-sagegreen/25 text-charcoal'
                      : 'bg-blushtint text-darkcoral'
                      }`}
                  >
                    {item.badge}
                  </span>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold tracking-tight text-charcoal sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-forestgreen sm:text-sm">
                    {item.desc}
                  </p>
                </article>
              </div>
            );
          })}
        </Slider>
      </div>
    </Container>
  );
}