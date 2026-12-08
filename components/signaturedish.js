"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";

import BhindiMasala from "../public/img/signature/bhindimasalafry.jpeg";
import ButterChicken from "../public/img/signature/butter-chicken.jpg";
import ChickenMandi from "../public/img/signature/chickenmandi.jpeg";
import SofianiBiriyani from "../public/img/signature/sofiyanibiriyani.jpeg";
import ChickenWhiteKurma from "../public/img/signature/chickenwhitekurma.jpeg";
import Crab from "../public/img/signature/crab.jpeg";
import Squid from "../public/img/signature/squid.jpg";
import DalMuttonSalna from "../public/img/signature/dalmuttoncheema.jpeg";
import PotatoCheeseBall from "../public/img/signature/potatocheeseball.jpeg";
import PrawnRoast from "../public/img/signature/Prawnroast.webp";
import SpicyFishCurry from "../public/img/signature/spicy-fish-curry.jpeg";
import Roti from "../public/img/signature/roti.jpeg";


const dishes = [
  { title: "Chicken White Biriyani", image: SofianiBiriyani },
  { title: "Chicken Mandi", image: ChickenMandi },
  { title: "Spicy Fish Curry", image: SpicyFishCurry },
  { title: "Butter Chicken", image: ButterChicken },
  { title: "Prawn Roast", image: PrawnRoast },
  { title: "Roti", image: Roti },
  { title: "Bhindi Masala Fry", image: BhindiMasala },
  { title: "Dal Mutton Cheema", image: DalMuttonSalna },
  { title: "Squid Fry", image: Squid },
  { title: "Potato Cheese Balls", image: PotatoCheeseBall },
  { title: "Chicken White Kurma", image: ChickenWhiteKurma },
  { title: "Crab Curry", image: Crab },
];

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
    { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 2 } },
    { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 2, slidesToScroll: 2 } },
    { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

export default function SignatureDish() {
  return (
    <section
      aria-labelledby="signature-dishes-heading"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 xl:px-0"
    >
      <p className="text-center text-xs font-bold uppercase tracking-widest text-darkcoral">
        Our Signature Dish
      </p>
      <h2
        id="signature-dishes-heading"
        className="mt-1 mb-7 text-center text-2xl font-bold tracking-wide text-charcoal sm:text-3xl"
      >
        Our Signature Dishes
      </h2>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-5">
        {/* First Card: View all sample menus (outside slider, on the left) */}
        <div className="lg:col-span-3">
          <div className="p-2 text-center sm:p-3">
            <Link
              href={`/meal-subscription#full-menu-tables-heading`}
              className="group flex aspect-square w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-darkcoral/45 bg-blushtint/75 p-4 text-center shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-darkcoral hover:bg-blushtint"
            >
              <span className="rounded-full bg-sagegreen/30 px-3 py-1 text-[11px] font-bold tracking-wider text-charcoal uppercase">
                Lunch • Dinner • Veg
              </span>
              <span className="mt-3 text-base font-extrabold leading-snug text-charcoal group-hover:text-darkcoral sm:text-lg">
                View all sample menus
              </span>
              <span className="mt-1.5 text-xs leading-relaxed text-forestgreen">
                Browse our rotating homemade meal options
              </span>
              <span className="mt-4 inline-flex items-center rounded-full bg-darkcoral px-4 py-2 text-xs font-bold text-warmcream transition group-hover:bg-decorativecoral">
                Explore Menus →
              </span>
            </Link>
            <div className="flex min-h-16 items-center justify-center py-3 text-xs font-bold uppercase tracking-wider text-forestgreen">
              Full Lineup
            </div>
          </div>
        </div>

        {/* Right Side: All signature dishes inside the slider */}
        <div className="min-w-0 lg:col-span-9">
          <Slider {...settings} className="m-0">
            {dishes.map((dish) => (
              <article key={dish.title} className="p-2 text-center sm:p-3">
                <figure className="m-0">
                  <Image
                    src={dish.image}
                    alt={`${dish.title} – signature dish`}
                    sizes="(max-width: 480px) 100vw, (max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="aspect-square h-auto w-full rounded-2xl object-cover shadow-xs"
                  />
                  <figcaption>
                    <h3 className="flex min-h-16 items-center justify-center py-3 text-sm font-bold uppercase tracking-wider text-darkcoral">
                      {dish.title}
                    </h3>
                  </figcaption>
                </figure>
              </article>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}