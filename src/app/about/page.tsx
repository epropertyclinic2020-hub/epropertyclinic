import PropertyClinicAbout from "@/components/PropertyClinicAbout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Property Clinic’s sale and rental services in Nagpur and how to reach the team.",
};

export default function AboutPage() {
  return <PropertyClinicAbout />;
}
