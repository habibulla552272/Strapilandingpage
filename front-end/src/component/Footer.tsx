"use client";
import Link from "next/link";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getFooter, STRAPI_URL } from "../app/api";
import { FooterData } from "@/type/footer";

const Footer = () => {
  const [footer, setFooter] = useState<FooterData | null>(null);

  useEffect(() => {
    async function fetchFooter() {
      const footerData = await getFooter();
      setFooter(footerData);
    }
    fetchFooter();
  }, []);

  const presentItem = (text: string | undefined): string[] => {
    if (!text) return [];

    return text.split(",").map((item) => item.trim());
  };

  const linkItems = footer?.map((item) => {
    if (item.text) return presentItem(item.text);
    return [];
  });

  console.log("footer data", footer);
  console.log("footer link item", linkItems);

  return (
    <footer className="bg-[#EFEFFD] text-gray-800 py-16 px-6  mx-auto">
      <div className="w-full mx-auto overflow-hidden">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 ">
          {/* Left Section - Logo and Description */}
          {footer?.map((item, index) => (
            <div key={item.id}>
              {item?.logo ? (
                <div className="md:col-span-1">
                  <div className="">
                    <img
                      src={`${STRAPI_URL}${item?.logo?.url}`}
                      alt="logo"
                      width={96}
                      height={80}
                      className=" object-cover"
                    />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.discription}
                  </p>
                </div>
              ) : (
                ""
              )}

              {/* Quick Links */}
              <div>
                <h3 className="text-gray-800 font-semibold text-lg mb-6">
                  {item.tittle}
                </h3>

                {item?.text ? (
                  <ul className="space-y-3 flex flex-col">
                    {linkItems?.[index]?.map((item, index) => (
                      <li key={index}>
                        <Link
                          href="/"
                          className="text-gray-600 hover:text-purple-600 transition text-sm"
                        >
                          {/* My Books */}
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  ""
                )}
              </div>

              {/* Get In Touch */}
              {/* <div>
                <h3 className="text-gray-800 font-semibold text-lg mb-6">
                  Get In Touch
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  <span className="text-gray-600 text-sm">Made With Love</span>
                </div>
                <p className="text-gray-600 text-sm">
                  <a
                    href="mailto:support@buildastorytime.com"
                    className="hover:text-purple-600 transition overflow-y-auto"
                  >
                    Support@buildastorytime.com
                  </a>
                </p>
              </div> */}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 mb-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2025 Build a Story Time. All rights reserved.</p>
          {/* <div className="flex gap-6">
            <Link
              href="#"
              className="hover:text-purple-600 transition font-medium"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="hover:text-purple-600 transition font-medium"
            >
              Privacy
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
