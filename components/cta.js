import React from 'react';
import Link from 'next/link';

export default function Cta() {
  return (
    <section
      aria-labelledby="party-cta-heading"
      className="bg-warmcream py-10 sm:py-14"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-blushtint/20 bg-charcoal px-6 py-8 text-center text-warmcream shadow-md sm:mx-auto sm:px-10 sm:py-10 lg:flex-row lg:px-12 lg:py-12 lg:text-left">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-blushtint/15 px-3.5 py-1 text-xs font-bold tracking-widest text-decorativecoral uppercase">
            Party &amp; Event Catering
          </span>
          <h2
            id="party-cta-heading"
            className="mt-3 text-2xl leading-tight font-bold tracking-tight text-warmcream sm:text-3xl"
          >
            Worried about Party Orders Arrangement?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warmcream/90 sm:text-base lg:text-lg">
            Sit back and relax! We have got you covered till it&apos;s on
            your guest&apos;s table.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-wrap items-center justify-center gap-3 sm:w-auto lg:justify-end">
          <Link
            href="/party-order"
            className="inline-flex w-full items-center justify-center rounded-full bg-darkcoral px-7 py-3.5 text-sm font-bold text-warmcream shadow-xs transition-colors hover:bg-decorativecoral sm:w-auto sm:px-8 sm:py-4 sm:text-base"
          >
            Ask Expert
          </Link>
        </div>
      </div>
    </section>
  );
}