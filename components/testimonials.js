import React from 'react';
import Link from 'next/link';
import Container from './container';

const CUSTOMER_REVIEWS = [
  {
    name: 'Shahul Hameed',
    location: 'Indira Nagar',
    initials: 'SH',
    dishTag: 'Mutton Gravy',
    accent: 'coral',
    before: 'Mutton gravy was',
    highlight: 'very delicious',
    after:
      'with all the spices mixed to perfection—especially the subtle touch of potato that gave it an authentic South Tamil Nadu taste.',
  },
  {
    name: 'Aysha Maryam',
    location: 'Mandaveli',
    initials: 'AM',
    dishTag: 'Mandi',
    accent: 'sage',
    before: '',
    highlight: 'Loved the mandi',
    after: '—very flavorful, comforting, and aromatic.',
  },
  {
    name: 'Alimuddin',
    location: 'Royapettah',
    initials: 'A',
    dishTag: 'White Biriyani',
    accent: 'coral',
    before: 'Maa Shaa Allah,',
    highlight: 'white biriyani',
    after: 'was truly delicious with rich homemade warmth.',
  },
];

function Mark({ children, accent = 'coral' }) {
  const styles =
    accent === 'sage'
      ? 'bg-sagegreen/25 text-charcoal'
      : 'bg-blushtint text-darkcoral';

  return (
    <mark className={`rounded-md px-2 py-0.5 font-semibold ${styles}`}>
      {children}
    </mark>
  );
}

function Avatar({ name, location, initials, accent = 'coral' }) {
  const badgeStyle =
    accent === 'sage'
      ? 'bg-sagegreen/25 text-charcoal border-sagegreen/40'
      : 'bg-blushtint text-darkcoral border-darkcoral/25';

  return (
    <div className="mt-6 flex items-center gap-3.5 border-t border-blushtint pt-4">
      <div
        aria-hidden="true"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-extrabold ${badgeStyle}`}
      >
        {initials}
      </div>
      <div>
        <div className="text-sm font-bold text-charcoal sm:text-base">
          {name}
        </div>
        <div className="text-xs font-medium text-forestgreen">{location}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <Container>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {CUSTOMER_REVIEWS.map((review) => {
          const isSage = review.accent === 'sage';
          return (
            <article
              key={review.name}
              className={`flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${isSage
                  ? 'border-sagegreen/35 bg-white'
                  : 'border-blushtint bg-white'
                }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none font-serif text-decorativecoral"
                  >
                    &ldquo;
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${isSage
                        ? 'bg-sagegreen/25 text-charcoal'
                        : 'bg-blushtint text-darkcoral'
                      }`}
                  >
                    {review.dishTag}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-charcoal sm:text-base">
                  {review.before ? `${review.before} ` : ''}
                  <Mark accent={review.accent}>{review.highlight}</Mark>
                  {review.after ? ` ${review.after}` : ''}
                </p>
              </div>

              <Avatar
                name={review.name}
                location={review.location}
                initials={review.initials}
                accent={review.accent}
              />
            </article>
          );
        })}
      </div>

      <div className="mt-8 text-center text-xs text-forestgreen sm:text-sm">
        Want to taste today&apos;s freshly cooked specials? Check{' '}
        <Link
          href="/todays-menu-update"
          className="font-bold text-darkcoral underline hover:text-decorativecoral"
        >
          Today&apos;s Hot Meal
        </Link>{' '}
        or explore{' '}
        <Link
          href="/meal-subscription"
          className="font-bold text-darkcoral underline hover:text-decorativecoral"
        >
          Meal Subscription
        </Link>
        .
      </div>
    </Container>
  );
}