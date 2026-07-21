import type { OfficeLocation } from "@/types/content";

export const offices: OfficeLocation[] = [
  {
    label: "Corporate Office — Greater Noida",
    address: "Alpha Commercial Belt, Greater Noida, Uttar Pradesh, India",
    phone: "+91-80 1020 7777",
    email: "marketing@svrt.in",
  },
  {
    label: "Sales Office — Noida",
    address: "Sector-131, Noida, Uttar Pradesh, India",
    phone: "+91-80901 02060",
    email: "marketing@svrt.in",
  },
];

export const businessHours = [
  { day: "Monday – Saturday", hours: "9:30 AM – 6:30 PM" },
  { day: "Sunday", hours: "By appointment" },
];

export const inquiryCategories = [
  "Buying a Home",
  "Commercial Leasing",
  "Investment Advisory",
  "Careers",
  "Media & Press",
  "General Enquiry",
];
