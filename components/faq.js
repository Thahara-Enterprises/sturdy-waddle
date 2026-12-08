'use client';

import React from 'react';
import Link from 'next/link';
import Container from './container';
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/24/solid';

const FAQ_ITEMS = [
  {
    question: 'What is a Homemade Food Cloud Kitchen?',
    answer:
      'It is a kitchen unlike a typical restaurant kitchen—food is prepared with homemade care, authentic flavors, and takeaway or online delivery options.',
  },
  {
    question: 'How Does Ordering Work?',
    answer:
      'Place your request via our meal form or inquiry modal, receive confirmation details, and get doorstep delivery or takeaway depending on your preference.',
    linkLabel: 'Open Meal Subscription',
    linkHref: '/meal-subscription',
  },
  {
    question: 'Is Your Food Prepared Fresh?',
    answer:
      'Yes, meals are prepared fresh rather than sitting on a buffet counter—meaning your order is cooked with care for your meal window.',
  },
  {
    question: 'Are Special Dietary Requirements Accommodated?',
    answer:
      'No, We will bring dietician-approved food in near future.',
  },
  {
    question: 'Are There Delivery and Pickup Options?',
    answer:
      'Delivery is free within 5 km of our cloud kitchen (and per 2 parcels), with Porter-based charges applying for other Chennai locations.',
  },
  {
    question: 'How Soon Can I Get My Order?',
    answer:
      'Orders are scheduled around our daily kitchen cutoffs—10:00 AM for lunch and 6:00 PM for dinner—so meals arrive hot and on time.',
    linkLabel: "Check Today's Hot Meal",
    linkHref: '/todays-menu-update',
  },
  {
    question: 'What Payment Methods Are Accepted?',
    answer:
      'We support UPI apps such as GPay and PhonePe as well as online card/Stripe payments.',
  },
  {
    question: 'Can I Cancel or Modify an Order?',
    answer:
      'Yes, changes or cancellations are accepted before the applicable daily meal cutoff window.',
  },
  {
    question: 'Do You Offer Subscription Plans?',
    answer:
      'Yes, we offer daily, weekly, and monthly homemade meal plans as well as corporate team meals.',
    linkLabel: 'View Meal Plans',
    linkHref: '/meal-subscription',
  },
  {
    question: 'How Do I Contact Customer Support?',
    answer:
      'You can submit an inquiry on our site, use live chat, or call us directly at 9600052742.',
  },
  {
    question: 'Do You Have Reviews or Testimonials?',
    answer:
      'Yes—check the customer testimonials above or browse highlights on our Instagram page.',
  },
  {
    question: 'How Can I Partner with Your Cloud Kitchen?',
    answer:
      'Submit your cooking experience, specialties, and availability on our Become a Chef / Partner section to connect with our team.',
    linkLabel: 'Become a Chef',
    linkHref: '/become-a-chef',
  },
];

export default function Faq() {
  return (
    <Container className="!p-0">
      <div className="mx-auto w-full max-w-3xl space-y-3.5 px-4 sm:px-6">
        {FAQ_ITEMS.map((item) => (
          <Disclosure key={item.question}>
            {({ open }) => (
              <div
                className={`overflow-hidden rounded-2xl border transition ${open
                  ? 'border-darkcoral/35 bg-white shadow-md'
                  : 'border-white/80 bg-white/90 shadow-xs hover:bg-white'
                  }`}
              >
                <Disclosure.Button className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-decorativecoral/40 sm:px-6 sm:py-4.5 sm:text-base">
                  <span>{item.question}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${open
                      ? 'bg-darkcoral text-warmcream'
                      : 'bg-blushtint text-darkcoral'
                      }`}
                  >
                    <ChevronUpIcon
                      className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''
                        }`}
                    />
                  </span>
                </Disclosure.Button>

                <Disclosure.Panel className="border-t border-blushtint/70 bg-warmcream/45 px-5 pt-3.5 pb-4.5 text-xs leading-relaxed text-forestgreen sm:px-6 sm:text-sm">
                  <p>{item.answer}</p>
                  {item.linkHref && item.linkLabel && (
                    <Link
                      href={item.linkHref}
                      className="mt-2.5 inline-flex items-center text-xs font-bold text-darkcoral underline decoration-decorativecoral/60 underline-offset-4 hover:text-decorativecoral sm:text-sm"
                    >
                      {item.linkLabel} →
                    </Link>
                  )}
                </Disclosure.Panel>
              </div>
            )}
          </Disclosure>
        ))}
      </div>
    </Container>
  );
}