"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import SectionHeader from "./header";
import { getfeatures, STRAPI_URL } from "../app/api";
import { FeatureItem } from "@/type/features";

const Features = () => {
  const [features, setFeature] = useState<FeatureItem[] | null>(null);

  useEffect(() => {
    async function featchFeature() {
      const feature = await getfeatures();
      setFeature(feature);
    }
    featchFeature();
  }, []);

  //   console.log('feature data',features[0]?.icon?.url)

  return (
    <section className="bg-orange-300">
      <div className="mx-auto xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <SectionHeader
            title1="Amazing"
            title2=" Features"
            dis="Everything you need to create the perfect storybook"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {features?.map((feature: FeatureItem) => (
            <div key={feature.id} className="my-16 lg:my-20 bg-white ">
              <div className="group relative overflow-hidden border-border/50 bg-card p-6 transition-all  duration-300 hover:border-border hover:shadow-lg">
                <p
                  className=" flex items-center justify-center  w-14 h-14  rounded-lg  text-black"
                  // style={{
                  //   background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
                  // }}
                >
                  <img
                    src={`${STRAPI_URL}${feature?.icon?.url}`}
                    alt="icon"
                    width={28}
                    height={28}
                    className=" object-cover"
                  />
                </p>

                <div>
                  <h3 className=" text-2xl font-semibold text-black font-serif mb-1">
                    {feature?.tittle}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature?.discription}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* 
     {!showMore && (
          <div className="mt-12 flex justify-center">
            <Button
              onClick={() => setShowMore(true)}
              variant="outline"
              size="lg"
              className="border-border/50"
            >
              See More Features
            </Button>
          </div>
        )} */}
      </div>
    </section>
  );
};

export default Features;
