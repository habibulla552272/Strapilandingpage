import { getNavbarData } from "@/hoock/navbar";
import React from "react";
import NavbarForm from "./Navform";

export default async function Navbar() {
  const data = await getNavbarData();
  console.log(data);
  return (
    <div>
      <NavbarForm data={data} />
    </div>
  );
}
