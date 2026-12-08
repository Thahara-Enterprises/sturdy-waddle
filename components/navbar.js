"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Disclosure } from "@headlessui/react";
import Favicon from "../public/img/logo512.png";

const NAVIGATION = [
  { item: "Home", href: "/" },
  { item: "Halwa Corner", href: "/halwa-corner" },
  { item: "Party Orders", href: "/party-order" },
  { item: "Become a Chef", href: "/become-a-chef" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sagegreen/30 bg-sagegreen/20 backdrop-blur-md">
      <Disclosure
        as="nav"
        aria-label="Main navigation"
        className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8"
      >
        {({ open, close }) => (
          <>
            <div className="flex h-18 items-center justify-between gap-4">
              {/* Brand Logo */}
              <Link
                href="/"
                className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-darkcoral"
              >
                <Image
                  src={Favicon}
                  alt="Assafa Delicacy homemade food delivery Chennai"
                  width={52}
                  height={52}
                  className="h-11 w-11 rounded-full border-2 border-warmcream object-cover shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
                  priority
                />
                <span className="font-sans text-sm font-bold tracking-tight text-black sm:text-base">
                  Assafa Delicacy
                </span>
              </Link>

              {/* Desktop Navigation Links */}
              <ul className="hidden items-center gap-1 lg:flex xl:gap-1.5">
                {NAVIGATION.map((nav) => {
                  const isActive = pathname === nav.href;
                  return (
                    <li key={nav.href}>
                      <Link
                        href={nav.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex items-center rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-darkcoral xl:px-4 ${isActive
                          ? "bg-warmcream text-darkcoral shadow-xs"
                          : "text-black text-shadow-warmcream hover:bg-warmcream/60 hover:text-charcoal"
                          }`}
                      >
                        {nav.item}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Desktop Primary Meal Actions */}
              <div className="hidden items-center gap-2.5 lg:flex">
                <Link
                  href="/todays-menu-update"
                  className="inline-flex items-center rounded-full border border-charcoal/15 bg-warmcream px-4 py-2 text-xs font-bold tracking-wide text-charcoal shadow-xs transition hover:bg-blushtint xl:text-sm"
                >
                  Today&apos;s Hot Meal
                </Link>

                <Link
                  href="/meal-subscription"
                  className="inline-flex items-center rounded-full bg-darkcoral px-4 py-2 text-xs font-bold tracking-wide text-warmcream shadow-sm transition hover:bg-decorativecoral xl:px-5 xl:text-sm"
                >
                  Meal Subscription
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <div className="flex items-center lg:hidden">
                <Disclosure.Button
                  aria-label="Toggle Menu"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-warmcream/90 text-charcoal shadow-2xs transition hover:bg-warmcream focus:outline-none focus-visible:ring-2 focus-visible:ring-darkcoral"
                >
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    {open ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </Disclosure.Button>
              </div>
            </div>

            {/* Mobile Dropdown Panel */}
            <Disclosure.Panel className="border-t border-charcoal/10 pt-3 pb-5 lg:hidden">
              <div className="flex flex-col gap-1 rounded-2xl border border-blushtint bg-warmcream p-3 shadow-md">
                {NAVIGATION.map((nav) => {
                  const isActive = pathname === nav.href;
                  return (
                    <Link
                      key={nav.href}
                      href={nav.href}
                      onClick={() => close()}
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${isActive
                        ? "bg-blushtint text-darkcoral"
                        : "text-charcoal hover:bg-blushtint/50"
                        }`}
                    >
                      {nav.item}
                    </Link>
                  );
                })}

                <div className="my-2 border-t border-charcoal/10" />

                <div className="flex flex-col gap-2">
                  <Link
                    href="/todays-menu-update"
                    onClick={() => close()}
                    className="w-full rounded-full border border-darkcoral/30 bg-blushtint px-5 py-2.5 text-center text-sm font-bold text-darkcoral transition hover:bg-blushtint/80"
                  >
                    Today&apos;s Hot Meal
                  </Link>
                  <Link
                    href="/meal-subscription"
                    onClick={() => close()}
                    className="w-full rounded-full bg-darkcoral px-5 py-2.5 text-center text-sm font-bold text-warmcream shadow-xs transition hover:bg-decorativecoral"
                  >
                    Meal Subscription
                  </Link>
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </header>
  );
}