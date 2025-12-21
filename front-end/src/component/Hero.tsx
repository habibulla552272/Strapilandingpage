"use client";

import Image from "next/image";
import Link from "next/link";
import { getHero, STRAPI_URL } from "../app/api";
import { useEffect, useState } from "react";
import { DataItem } from "../type/hero";

export default function Hero() {
  const [heroData, setHeroData] = useState<DataItem[] | null>(null);

  useEffect(() => {
    async function fetchhero() {
      const data = await getHero();
      setHeroData(data);
    }
    fetchhero();
  }, []);

  const hero = heroData?.[0];

  // console.log('data 2',hero?.icon1?.url)

  return (
    <section
      className="relative overflow-hidden  rounded-xl lg:grid xl:h-[70vh] md:m-6 m-2 lg:place-content-center
                 bg-cover bg-center"
      style={{
        backgroundImage: hero?.images?.url
          ? `url(${STRAPI_URL}${hero?.images?.url})`
          : "url('/images/hero.png')",
      }}
    >
      <div className=" absolute inset-0 bg-black/30 "></div>
      {/* Content */}
      <div className="relative xl:w-7xl z-10 mx-auto    px-4 py-16 lg:px-6 lg:py-24 xl:px-8 xl:py-32">
        <div className=" text-start">
          <h1 className=" text-2xl md:text-2xl    font-bold w-[80%] text-white  xl:text-3xl font-serif">
            {hero?.discription}
          </h1>
          {/* <p className="mt-4 text-base text-gray-200 w-[60%] sm:text-lg/relaxed">
            Explore our premium iron and steel products with custom cutting,
            bending, and rebar services built for maximum performance, delivered
            with industrial precision, and tailored to your exact
            specifications.
          </p> */}
          <div className="mt-6 flex flex-col md:flex-row justify-start gap-4 flex-wrap ">
            <Link
              href="/how-it-work"
              className="inline-block rounded border gap-2 border-gray-200 bg-white/10 px-7 py-2 font-medium text-gray-200 shadow-sm transition-colors hover:bg-transparent hover:text-white"
            >
              <p className="flex gap-2 w-full">
                <Image
                  src={
                    hero?.icon2?.url
                      ? `${STRAPI_URL}${hero.icon2.url}`
                      : "/images/noinfo.png"
                  }
                  width={20}
                  height={20}
                  alt="icon"
                  className="object-cover"
                />

                {hero?.button1}
              </p>
            </Link>
            <Link
              href="/create-book"
              className="inline-block px-7 py-2 font-medium text-white transition-all"
              style={{
                borderRadius: "8px",
                background:
                  "var(--Gr, linear-gradient(90deg, #FF7CE5 0%, #5D5FEF 100%))",
                boxShadow: "0 6px 12px 0 rgba(0, 0, 0, 0.12)",
              }}
            >
              {hero?.button2}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
