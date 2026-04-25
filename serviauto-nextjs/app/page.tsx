import type { Metadata } from "next";
import { BUSINESS, SEO } from "@/data";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Servi Auto | Mobile Tire, Locksmith & Oil Change — Calgary, AB",
  description: SEO.defaultDescription,
  alternates: { canonical: BUSINESS.website },
};

export default function HomePage() {
  return <HomeClient />;
}
